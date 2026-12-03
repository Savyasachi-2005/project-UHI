# Unsung Heroes of India

**They stood between us and the unknown.**

*Unsung Heroes of India* is a digital memorial and living archive dedicated to the men and women who protected this nation — often far from recognition, and sometimes at the cost of their lives.

This project remembers soldiers, sailors, air warriors, coast guards, CAPF personnel, and other defence contributors whose courage, service, and sacrifice deserve to be known with dignity.

> Independent memorial archive. No official government affiliation or endorsement is implied.

---

## Why this archive exists

India’s freedom and security were never free.

Behind every peaceful morning, every secure border, and every rescued life are people who accepted responsibilities most of us will never fully understand. Some returned home. Some never did. Some continue to serve, far from the people and places they protect.

Many of their stories live only in citations, family photographs, village memories, and quiet personal accounts. This archive exists so those stories are not forgotten.

---

## What you will find here

- Hero profiles drawn from documented historical and official sources  
- An introduction to India’s defence and national security services  
- A defence timeline of eras and operations  
- A growing collection of names that deserve wider remembrance  
- A contribution path for families, researchers, and volunteers  

This is not a complete record. It is a beginning — and it will keep growing.

### Site map

| Path | Purpose |
|------|---------|
| `/` | Memorial home |
| `/explore` | Browse all heroes |
| `/forces` | Defence forces overview |
| `/timeline` | Defence timeline |
| `/hero/:slug` | Individual hero profile |
| `/about` | About the archive |
| `/submit` | Contribute a story or contribute via GitHub |

---

## Contribute to the archive

There are still many unsung heroes waiting to be remembered.

### 1. Share a story (no coding)

Use the contribution form:

**[Unsung Heroes of India — Contribute a Story](https://forms.gle/P2WmSLBfDhNvtGrz8)**

You can submit:

- A **hero profile**
- An **incident or operation**
- A **personal / family story**
- A **correction** to an existing entry

Every submission is reviewed and verified before publication.

### 2. Contribute on GitHub

Repository: **[Savyasachi-2005/project-UHI](https://github.com/Savyasachi-2005/project-UHI)**

1. Fork the repository  
2. Add or improve content under `content/`  
3. Open a pull request with sources listed  
4. Or [open an issue](https://github.com/Savyasachi-2005/project-UHI/issues) to suggest a name without writing code  

### What helps most

When sharing a story, include as much of the following as you can:

- Full name and rank  
- Service / force / unit  
- Year or period of the action  
- Place or operation (if known)  
- Award or recognition (if any)  
- Reliable sources, links, or references  
- Permission notes for any photographs you share  

Accuracy and respect matter more than speed.

### Adding a hero via JSON (advanced)

Hero profiles live in `content/heroes/*.json`.

1. Copy an existing file in `content/heroes/` as a starting point  
2. Use a unique `slug` (lowercase, hyphenated) matching the filename  
3. Fill `fullName`, `rank`, `serviceId`, `unit`, dates/period, award, intro, and `storySections` with sources  
4. Set `serviceId` to one of: `indian-army`, `indian-navy`, `indian-air-force`, `indian-coast-guard`, `capf`, `other-contributors`  
5. Open a pull request  

Service pages live in `content/services/*/service.json` (see `content/services/service.template.json`).

---

## Run locally

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

```bash
npm run build
npm run preview


## Our promise

- Stories are treated with dignity  
- Claims are grounded in documented sources wherever possible  
- This archive remains independent and memorial in spirit  
- Planned sections (region discovery, sources hub, awards index, and more) are marked as coming soon on the site  

---

## A living tribute

Some of India’s most meaningful stories may never appear in textbooks.

They may live in a mother’s memory, a unit diary, a fading newspaper cutting, or a photograph kept carefully for decades.

If you carry one of those stories, this archive is for you — and for them.

**Know a story that deserves to be remembered?**  
Help us add it: [Contribute form](https://forms.gle/P2WmSLBfDhNvtGrz8) · [GitHub](https://github.com/Savyasachi-2005/project-UHI) · `/submit`

---

*Built to preserve stories. Dedicated to those who served.*
