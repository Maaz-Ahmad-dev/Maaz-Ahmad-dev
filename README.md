![Maaz Ahmad · Power Platform Developer](./workflow.svg)

**[Portfolio ↗](https://maaz-ahmad-portfolio.vercel.app/)**　·　**[LinkedIn ↗](https://www.linkedin.com/in/maaz-ahmad-devs/)**　·　Multan, Pakistan

Hey, I'm **Maaz** 👋 I build apps and automate repetitive work. Somewhere between filing invoices and sorting emails, I figured out how to [make a cartoon with a git push](#from-git-push-to-a-cartoon).

## Can you break my flow?

A new client in HubSpot triggers a **Power Automate** flow that creates a folder in **SharePoint**. Another flow files incoming attachments using the client ID in the subject line.

My little JavaScript demo knows two clients, `CL-042` and `CL-107`. **Pick an email** and guess where the PDF goes before you open it.

<details>
<summary>📨　<code>[CL-042]</code> Signed agreement</summary>

**Filed →** `Clients/CL-042/agreement.pdf`

One ID, one matching folder. The rest of the subject can change without affecting the route.

</details>

<details>
<summary>📨　<code>Re: Fwd:</code> Signed agreement</summary>

**Review →** Missing ID. The subject looks familiar, but the filename alone can't tell us who owns the document.

</details>

<details>
<summary>📨　<code>[CL-042]</code> Revised agreement for <code>[CL-107]</code></summary>

**Review →** Two different IDs. A first-match rule could quietly send the file to the wrong place. The demo stops here and asks a human to check.

</details>

[Read the routing code](./lab/router.mjs) · [Try your own subject line](./lab/README.md)

## My tech stack

<picture>
  <source media="(max-width: 660px)" srcset="./assets/stack-small.svg">
  <img src="./assets/stack.svg" alt="Power Apps, Power Automate, Power Pages, SharePoint, n8n and TypeScript">
</picture>

<details>
<summary><strong>Open the rest of my toolbox</strong></summary>

- **Apps** · Power Fx, canvas apps, PCF controls, Flutter, React Native, Android
- **Automation** · Cloud and desktop flows, RPA, REST APIs, webhooks, JSON
- **Web** · Liquid, JavaScript, HTML, CSS
- **Data and integrations** · Python, SQL, XML, Microsoft 365, Google Workspace
- **Development** · Git, GitHub Actions, Postman

</details>

## Two questions I built apps to answer

<picture>
  <source media="(max-width: 660px)" srcset="./assets/apps-small.svg">
  <img src="./assets/apps.svg" alt="Concept views of the staffing and equipment loan apps, showing sample submissions and device availability.">
</picture>

<sub>Illustrations using sample data</sub>

**Did we submit that candidate?** Recruiters can register candidates, track submissions and manage documents and employee records in one app. I built its custom **PCF controls** in **TypeScript**.

**Is there a laptop I can borrow?** I built a responsive **canvas app** where staff can see what's available, check out laptops, phones and monitors, and record returns.

<details>
<summary><strong>Three more things I've built</strong></summary>

- **A company website** · I co-developed a Power Pages site using Liquid for dynamic content and JavaScript for interactive forms. I also customized SharePoint sites.
- **An invoice flow** · Power Automate takes each invoice through validation, approval and payment tracking.
- **A form converter** · I turned XFA forms into structured XML so Claude could extract the data.

</details>

## From git push to a cartoon

I also use **GitHub Actions** as a render farm for [**Shorts Studio**](https://github.com/Maaz-Ahmad-dev/shorts-studio). I pick a short in [`render.json`](https://github.com/Maaz-Ahmad-dev/shorts-studio/blob/main/render.json) and push. The workflow renders the 3D scenes in parallel, stitches them together and adds captions and sound.

![An animated filmstrip of a little cube bouncing across five frames](./assets/studio.svg)

[Explore the repo ↗](https://github.com/Maaz-Ahmad-dev/shorts-studio)　·　[See the render workflow ↗](https://github.com/Maaz-Ahmad-dev/shorts-studio/blob/main/.github/workflows/render.yml)

---

**What would you automate?** [Tell me on LinkedIn ↗](https://www.linkedin.com/in/maaz-ahmad-devs/)
