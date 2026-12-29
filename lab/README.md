# Where does the PDF go?

This is an offline JavaScript sketch of a routing decision inspired by my Power Automate work. The client IDs, messages and review rules are examples. It prints a destination without connecting to a mailbox or writing any files.

From the repository root, run the three examples with Node.js 18 or later.

```sh
node lab/router.mjs
```

Try a different subject by putting it in quotes. Can you predict what happens if the same ID appears twice?

```sh
node lab/router.mjs "[CL-107] Re: [CL-107] Signed agreement"
node lab/router.mjs "[CL-500] Signed agreement"
```

The demo recognizes bracketed IDs like `[CL-042]` and `[CL-107]`. Repeated copies of the same ID count once. Missing, unknown or conflicting IDs go to review. A real system should also verify the sender and permissions before accepting any document.

[Read the code](./router.mjs) · [Back to the profile](../README.md)
