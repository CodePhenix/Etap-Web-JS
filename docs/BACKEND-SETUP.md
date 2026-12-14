# Local back end: Docker, PostgreSQL and Directus

This guide explains **how** and above all **why** the project's local back end is set up the way it is. The goal: anyone can set it up on their own and understand what it does.

---

## Contents

1. [What we are building](#1-what-we-are-building)
2. [Docker concepts to know](#2-docker-concepts-to-know)
3. [Install Docker on Ubuntu](#3-install-docker-on-ubuntu)
4. [Project files](#4-project-files)
5. [Writing the `docker-compose.yml` yourself](#5-writing-the-docker-composeyml-yourself)
6. [First run](#6-first-run)
7. [Apply the content schema](#7-apply-the-content-schema)
8. [Connect Nuxt to Directus](#8-connect-nuxt-to-directus)
9. [Everyday commands](#9-everyday-commands)
10. [Common problems](#10-common-problems)

---

## 1. What we are building

The site has three layers:

```
Browser ──► Nuxt (front + server/api)  ──►  Directus  ──►  PostgreSQL
            localhost:3000                  localhost:8055   (no public port)
            yarn dev                        └───── Docker Compose ─────┘
```

| Part | Role |
|---|---|
| **PostgreSQL** | The database: stores the content, the accounts and the configuration. |
| **Directus** | The headless CMS: an admin interface to manage content, and a REST API to read it. It reads from and writes to PostgreSQL. |
| **Nuxt** | The website. Its `server/api/` routes call Directus (with `@directus/sdk`) and send the front end only what it needs. |
| **Docker Compose** | Starts PostgreSQL and Directus together, in the right order, connected to each other. |

**Why Docker?** Without Docker, everyone would have to install PostgreSQL and Directus on their machine, with different versions and settings. With Docker, a single file (`docker-compose.yml`) describes the environment, and everyone gets **exactly the same one** with a single command.

---

## 2. Docker concepts to know

| Concept | Definition | Analogy |
|---|---|---|
| **Image** | A frozen template containing a program and everything it needs. Downloaded from Docker Hub (e.g. `postgres:16-alpine`). | A recipe |
| **Container** | A running instance of an image, isolated from the rest of the machine. You can create, stop and delete containers at will. | The dish made from the recipe |
| **Volume** | Storage that **outlives** the container. Without a volume, deleting a container deletes its data. | The fridge where you keep leftovers |
| **Bind mount** | A folder from **your project** made visible inside the container. | A window between your PC and the container |
| **Port** | A container is isolated. `"8055:8055"` connects port 8055 on your PC to port 8055 in the container. | A door to the outside |
| **Compose network** | Compose creates a private network where each service can be reached **by its name** (e.g. `database`). | An internal phone book |
| **Environment variable** | A value passed to the container at startup (password, URL…). | The settings you give the program |

---

## 3. Install Docker on Ubuntu

> Directus is not installed on the machine: it runs **inside** Docker. So installing Docker is all you need.

Install **Docker Engine** from Docker's official repository rather than Ubuntu's `docker.io` package, which is often older. Never install both: they conflict.

### 3.1 Add Docker's signing key

```bash
sudo apt update
sudo apt install ca-certificates curl
sudo install -m 0755 -d /etc/apt/keyrings
sudo curl -fsSL https://download.docker.com/linux/ubuntu/gpg -o /etc/apt/keyrings/docker.asc
sudo chmod a+r /etc/apt/keyrings/docker.asc
```

- `apt` downloads packages from **repositories**. To trust a third-party repository, it needs the author's **public key**: it is used to check that packages really come from Docker and have not been tampered with.
- `ca-certificates` and `curl` are used to download the key over HTTPS.
- `install -m 0755 -d` creates the `/etc/apt/keyrings` folder with the right permissions. `chmod a+r` makes the key readable by `apt`.

### 3.2 Register the repository

```bash
echo "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.asc] https://download.docker.com/linux/ubuntu $(. /etc/os-release && echo "$VERSION_CODENAME") stable" | sudo tee /etc/apt/sources.list.d/docker.list > /dev/null
```

- This writes a line to `/etc/apt/sources.list.d/docker.list` that tells `apt`: "there is a repository at this address, signed with this key".
- `$(dpkg --print-architecture)` is replaced by the processor architecture (`amd64`…).
- `$(. /etc/os-release && echo "$VERSION_CODENAME")` is replaced by the code name of your Ubuntu version (`noble`, `jammy`…).
- `sudo tee` writes the file with administrator rights. A plain `>` after `sudo echo` would not work: the shell writes the file, not `sudo`.

### 3.3 Install

```bash
sudo apt update
sudo apt install docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin
```

- `apt update` reloads the list of repositories, including the new one.
- `docker-ce`: the Docker engine. `docker-ce-cli`: the `docker` command. `containerd.io`: what actually runs the containers. `docker-compose-plugin`: the `docker compose` command.

### 3.4 Use Docker without `sudo`

```bash
sudo usermod -aG docker $USER
```

- By default, only root can talk to the Docker engine. This command adds your user to the `docker` group. `-aG` means "append (`a`) to the group (`G`)" without removing your other groups.
- **You must log out and log back in**: groups are only read when a session starts.

### 3.5 Check

```bash
docker run hello-world
docker compose version
```

- `docker run hello-world` downloads a small test image and runs it. If "Hello from Docker!" is displayed, the engine works.
- `docker compose version` checks that the Compose plugin is installed.

Official documentation: <https://docs.docker.com/engine/install/ubuntu/>

---

## 4. Project files

```
Etap-Web-JS/
├── docker-compose.yml      ← describes the services (committed)
├── .env.example            ← template of the variables (committed)
├── .env                    ← your real values (NEVER committed)
└── directus/
    ├── uploads/            ← files uploaded to Directus (contents ignored by Git)
    │   └── .gitkeep
    └── extensions/         ← optional Directus extensions (committed)
        └── .gitkeep
```

### 4.1 `docker-compose.yml`

#### The `database` service

```yaml
database:
  image: postgres:16-alpine
```
The official PostgreSQL 16 image, `alpine` variant (based on a very lightweight Linux distribution).

```yaml
  restart: unless-stopped
```
Docker restarts the container if it crashes or after the PC reboots, unless you stopped it yourself.

```yaml
  environment:
    POSTGRES_DB: ${DB_DATABASE}
    POSTGRES_USER: ${DB_USER}
    POSTGRES_PASSWORD: ${DB_PASSWORD}
```
On the **very first start**, the PostgreSQL image reads these variables to create the database, the user and its password. `${...}` is replaced by the value found in `.env`.

```yaml
  volumes:
    - db_data:/var/lib/postgresql/data
```
PostgreSQL stores its data in `/var/lib/postgresql/data`, inside the container. This folder is plugged into the `db_data` volume, so the data survives when the container is stopped or deleted.

```yaml
  healthcheck:
    test: ["CMD-SHELL", "pg_isready -U ${DB_USER} -d ${DB_DATABASE}"]
    interval: 5s
    timeout: 5s
    retries: 10
```
Every 5 seconds, Docker runs `pg_isready`, which asks PostgreSQL whether it accepts connections. The service is marked "healthy" once the answer is yes.

The `database` service has **no `ports`**: PostgreSQL can only be reached by Directus, on the internal network. Nobody else can connect to it from outside.

#### The `directus` service

```yaml
directus:
  image: directus/directus:12.0.2
```
The version is pinned. With `latest`, two people could end up on two different versions without knowing it. To upgrade, change this number in a commit, and everyone follows.

```yaml
  ports:
    - "8055:8055"
```
Makes Directus available at `http://localhost:8055`. Format: `"pc_port:container_port"`.

```yaml
  depends_on:
    database:
      condition: service_healthy
```
Directus only starts once the database is "healthy". Otherwise it could try to connect to a database that is not ready yet, and crash.

```yaml
  environment:
    SECRET: ${DIRECTUS_SECRET}
    PUBLIC_URL: ${DIRECTUS_PUBLIC_URL}
    LICENSE_KEY: ${DIRECTUS_LICENSE_KEY:-}
```
- `SECRET`: used to **sign** login tokens. Anyone who knows it can forge tokens, so it must be long, random and private.
- `PUBLIC_URL`: the public address of Directus, used to build links (image URLs, redirects).
- `LICENSE_KEY`: empty = free **Core** plan. `:-` means "empty value if the variable does not exist".

```yaml
    DB_CLIENT: pg
    DB_HOST: database
    DB_PORT: 5432
    DB_DATABASE: ${DB_DATABASE}
    DB_USER: ${DB_USER}
    DB_PASSWORD: ${DB_PASSWORD}
```
The database connection:
- `pg` = PostgreSQL;
- `DB_HOST: database`: the **name of the service** declared above. On the Compose network, that name works as an address;
- `5432` is PostgreSQL's standard port;
- the credentials come from the **same variables** as the ones given to PostgreSQL, so they always match.

```yaml
  volumes:
    - ./directus/uploads:/directus/uploads
    - ./directus/extensions:/directus/extensions
```
Two *bind mounts*: files uploaded to Directus appear in the project's `directus/uploads/`, and any extension placed in `directus/extensions/` is loaded by Directus.

```yaml
volumes:
  db_data:
```
Declares the named volume `db_data`, created and managed by Docker.

### 4.2 `.env.example` and `.env`

| Variable | Role | Local value |
|---|---|---|
| `DB_DATABASE` | Database name | `directus` |
| `DB_USER` | PostgreSQL user | `directus` |
| `DB_PASSWORD` | Its password | your choice |
| `DIRECTUS_SECRET` | Token signing secret | generated with `openssl rand -hex 32` |
| `DIRECTUS_PUBLIC_URL` | Directus address | `http://localhost:8055` |
| `DIRECTUS_LICENSE_KEY` | License key | empty (Core plan) |
| `NUXT_DIRECTUS_URL` | Address Nuxt uses to reach Directus | `http://localhost:8055` |
| `NUXT_DIRECTUS_TOKEN` | Static token of the "Nuxt API" user ([section 8](#8-connect-nuxt-to-directus)) | empty until you create it |

- **`.env.example`** is committed: it is the **instructions**, the list of variables to provide, with no secrets.
- **`.env`** is **never** committed: it holds each person's real values. Nuxt's `.gitignore` already ignores it (`.env`, `.env.*`, with the `!.env.example` exception).
- Docker Compose **automatically** reads the `.env` file next to `docker-compose.yml`.

---

## 5. Writing the `docker-compose.yml` yourself

The file is not generated: you put it together from the documentation.

**Where to find the information**

| Source | What you find there |
|---|---|
| Directus docs: [Create a Project](https://directus.com/docs/getting-started/create-a-project), [Deploying](https://directus.com/docs/self-hosting/deploying) | the image, the port (8055), the `SECRET`, `PUBLIC_URL` and `DB_*` variables |
| [`postgres` page on Docker Hub](https://hub.docker.com/_/postgres) | the `POSTGRES_*` variables and the data folder |
| [Docker Compose reference](https://docs.docker.com/reference/compose-file/services/) | the syntax (`services`, `ports`, `volumes`, `depends_on`…) |

**The approach**

1. **A minimal service**: `image` + `ports`. Run it, read the error, add what is missing.
2. **The database**: a `postgres` service with its `POSTGRES_*` variables.
3. **Connect Directus to the database**: `DB_*` variables, with `DB_HOST` = the name of the database service.
4. **Keep the data**: for each service, ask *"what must survive if I delete the container?"* and give it a volume.
5. **Move values to `.env`**: replace each value with `${NAME}`, then list those variables in `.env.example`.
6. **Make startup reliable**: `healthcheck` + `depends_on`, so Directus waits for the database.

**Check without running anything**

```bash
docker compose config
```
Shows the file as Docker understands it, with the values from `.env`, and reports syntax errors or missing variables.

---

## 6. First run

Run every command **from the root of the repository**.

```bash
cp .env.example .env
```
Creates your `.env` from the template. `cp` copies: the template stays untouched.

```bash
openssl rand -hex 32
```
Generates 32 random bytes displayed in hexadecimal (64 characters). Paste the result after `DIRECTUS_SECRET=` in `.env`, and choose a `DB_PASSWORD`.

```bash
docker compose up -d
```
- `up` creates and starts the services described in `docker-compose.yml`.
- `-d` (*detached*) runs them in the background: the terminal stays free, and closing it stops nothing.

```bash
docker compose logs -f directus
```
- Shows the log of the `directus` service. `-f` (*follow*) keeps printing new lines.
- It is the only way to see what is happening, since Directus runs in the background.
- `Ctrl+C` stops the **display**, not Directus.

Then open **<http://localhost:8055>**: a welcome screen asks you to create the **first administrator account**. This account is stored in PostgreSQL, so it is kept for the next starts.

Each developer does the same on their side and gets **their own database**, independent from everyone else's.

---

## 7. Apply the content schema

A fresh Directus is empty: no collections, no fields. The project's content model (services, projects, FAQ…) is saved in **`directus/snapshot.json`**, which is committed. The `docker-compose.yml` mounts it inside the container at `/directus/snapshot.json`.

```bash
docker compose exec directus npx directus schema apply --yes /directus/snapshot.json
```

- `docker compose exec directus` runs a command **inside** the running `directus` container.
- `npx directus schema apply` is the Directus CLI command that creates or updates collections and fields to match the snapshot.
- `--yes` skips the confirmation prompt.

Reload the Directus app: the collections appear in the left menu, empty.

**When you change the schema yourself** (new field, new collection), export it so the others can apply it:

```bash
docker compose exec directus npx directus schema snapshot --yes /directus/snapshot.json
```

Then commit `directus/snapshot.json`.

> The snapshot contains the **structure only**: no content, and **no roles, policies or users**. Those are created by hand in each Directus (next section).

---

## 8. Connect Nuxt to Directus

The browser never talks to Directus directly. Nuxt's `server/api/` routes call Directus with a **read-only token**, which stays on the server ([section 1](#1-what-we-are-building)). To get that token, Directus needs a dedicated account with limited rights.

### 8.1 Directus vocabulary

| Term | What it is |
|---|---|
| **Access policy** | A set of permissions: which collections, which actions (create, read, update, delete). |
| **Role** | A group of users, with one or more policies attached. |
| **User** | An account. A user gets the permissions of its role. |
| **Static token** | A fixed key attached to a user. A program sends it to act as that user, without a password. |

### 8.2 Create the "Website" policy and role

In **Settings → Access Policies**, create a policy named **Website**:

- **App access**: off (this account never logs into the Directus app).
- **Admin access**: off.
- Permissions:

| Collection | Create | Read | Update | Delete |
|---|---|---|---|---|
| Content collections (`services`, `projects`, `technologies`, `reviews`, `faq`, `client_logos`, `team_photos`, `partners`, `adn`, `site_settings`) | | ✅ | | |
| Junction tables (`projects_technologies`, `projects_files`) | | ✅ | | |
| `directus_files` (system, for images) | | ✅ | | |
| `contact_message` | ✅ | | | |

`contact_message` is **Create only**: Nuxt can save a message from the contact form, but cannot read the messages, which contain personal data.

Then, in **Settings → User Roles**, create a role named **Website** and attach the **Website** policy to it.

### 8.3 Create the "Nuxt API" user and its token

In **User Directory**, create a user:

- **First name**: `Nuxt API` (no email or password needed: it never logs in).
- **Role**: `Website`.

On the user's page, in the **Token** field, generate a token, copy it, then **save the user**. The token is only valid once the user is saved.

### 8.4 Give the token to Nuxt

In `.env`:

```bash
NUXT_DIRECTUS_URL=http://localhost:8055
NUXT_DIRECTUS_TOKEN=paste-the-token-here
```

How Nuxt reads them: `nuxt.config.ts` declares two **private** keys in `runtimeConfig`:

```ts
runtimeConfig: {
  directusUrl: '',
  directusToken: '',
}
```

At startup, Nuxt replaces each key with the environment variable of the same name, prefixed with `NUXT_` and in upper snake case: `directusToken` ← `NUXT_DIRECTUS_TOKEN`. Keys outside `public` are only readable on the server, so the token never reaches the browser. `server/utils/directus.ts` reads them with `useRuntimeConfig()` to build the Directus client.

> Never put the token in the code, in `runtimeConfig.public`, or in `.env.example`.

Restart `yarn dev` after changing `.env`: it is only read at startup.

### 8.5 Check

**1. The token works and can read content:**

```bash
curl -H "Authorization: Bearer $(grep NUXT_DIRECTUS_TOKEN .env | cut -d= -f2)" \
  http://localhost:8055/items/services
```

- `-H "Authorization: Bearer …"` sends the token, like Nuxt does.
- `$(grep … | cut -d= -f2)` reads the token from `.env`, so it is not typed in the terminal history.

Expected: `{"data":[...]}` (an empty list if you have no content yet).

**2. The token cannot read contact messages:** run the same command on `/items/contact_message`. Expected: a `403` error.

**3. Nuxt's routes answer:** with `yarn dev` running, open <http://localhost:3000/api/services>. No token is needed here: the browser calls Nuxt, and Nuxt adds the token itself.

> curl tip: URLs with square brackets (Directus filters, e.g. `?filter[slug][_eq]=…`) need the `-g` option, otherwise curl reads the brackets as a range.

### 8.6 Available routes

| Route | Returns |
|---|---|
| `GET /api/services` | Services, sorted, without archived items |
| `GET /api/projects` | Project list (card fields only) |
| `GET /api/projects/:slug` | One project with its service, review, technologies and images; `404` if the slug does not exist |
| `GET /api/faq?page=services\|method\|contact` | FAQ of a page |
| `GET /api/faq?service=<slug>` | FAQ of a service; `400` if neither `page` nor `service` is given |
| `GET /api/reviews`, `/api/client-logos`, `/api/team-photos` | The matching lists |
| `GET /api/adn`, `/api/site-settings` | The singletons |

Read routes are cached for **1 hour** on the Nuxt server (stale-while-revalidate). A change made in Directus can take up to an hour to show; locally, restart `yarn dev` to see it straight away.

---

## 9. Everyday commands

| Command | Effect |
|---|---|
| `docker compose up -d` | Starts the services. |
| `docker compose ps` | Lists the services and their state (`running`, `healthy`…). |
| `docker compose logs -f directus` | Follows the Directus log. |
| `docker compose stop` | Stops the containers **without** deleting them. |
| `docker compose down` | Stops **and deletes** the containers. The volume is kept: **the data stays**. |
| `docker compose down -v` | Also deletes the volumes: **the database is wiped** and you start from scratch. |
| `docker compose pull` | Downloads the images, for example after a version change. |

> ⚠️ `down -v` cannot be undone. Only use it to start again from an empty database.

---

## 10. Common problems

**`permission denied while trying to connect to the Docker daemon socket`**
Your user is not in the `docker` group yet, or you have not logged back in since running `usermod`. Log out and back in (or reboot). Check with `groups`: `docker` must be listed.

**`Bind for 0.0.0.0:8055 failed: port is already allocated`**
Another program is already using port 8055, often another Directus started from a different folder. List containers with `docker ps` and stop the culprit, or change the left-hand port (`"8056:8055"`).

**Directus cannot connect to the database after changing `DB_PASSWORD`**
PostgreSQL only reads `POSTGRES_PASSWORD` on the **very first start**, when the volume is empty. Changing the password in `.env` afterwards does not change the database's password. Locally, the simplest fix is to start from scratch with `docker compose down -v`, then `docker compose up -d`.

**Empty variables: `The "DB_USER" variable is not set`**
The `.env` file is missing, misnamed, or not next to `docker-compose.yml`. Check with `ls -a`.

**`.env.example` missing after a copy**
Files starting with a dot are **hidden**. File managers do not always copy them. Use `ls -a` to see them, and `cp -r folder/. .` to copy a folder including its hidden files.

**`401` / `INVALID_CREDENTIALS` when calling Directus with the token**
The token is wrong, empty, or the user was not saved after generating it. Check `.env`, regenerate the token if needed, **save the user**, then restart `yarn dev`.

**`403 FORBIDDEN` on a collection that should be readable**
The **Website** policy has no Read permission on it, or the policy is not attached to the **Website** role. Check both in Settings.

**A Nuxt route returns a `500` error**
Look at the `yarn dev` terminal: the cause is usually an empty `NUXT_DIRECTUS_TOKEN`, Directus not running (`docker compose ps`), or a collection missing because the schema was not applied ([section 7](#7-apply-the-content-schema)).

**A change in Directus does not show on the site**
That is the 1-hour cache of the read routes. Restart `yarn dev`.