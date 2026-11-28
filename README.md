# Small Team Tools — Reorder Calculator

Calculate how many units to reorder while counting incoming stock once. This free browser demo includes a worked guide and previews of separate inventory and equipment workbooks.

[Try the live calculator](https://small-team-tools.brandon-j-criss.chatgpt.site/#try-it) · [Ask about a workbook](https://small-team-tools.brandon-j-criss.chatgpt.site/#availability)

For the free downloadable preview, open [Reorder Calculator v1.0.0-preview.1](https://github.com/firstdollaroperations/small-team-tools-demo/releases/tag/v1.0.0-preview.1) and download **small-team-tools-reorder-v1.0.0.zip** under Assets. The ZIP contains a single HTML calculator and worked guide, a README and the MIT license. No account is needed. Direct opening of the downloaded HTML (`file://`), mobile file handling and other browsers remain unverified; the tested desktop preview ran over localhost HTTP. See the release notes for the checks and limitations.

From this repository's directory, start a local server:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [http://127.0.0.1:8000/](http://127.0.0.1:8000/). Use the local server because the calculator loads as a JavaScript module. No package installation, account or API key is needed. Local page and asset links also work when served under a directory subpath. Canonical and social-preview URLs retain the original live Site address.

The calculator adds **in stock + on order**. If that total is at or below the reorder point, it suggests **max(0, target stock − total)**; otherwise it suggests zero. For example, 3 in stock + 2 on order, a reorder point of 5 and a target of 15 produce an order of 10.

Use the same unit throughout. Inputs must be whole, nonnegative JavaScript safe integers, their combined stock quantity must also be a safe integer, and the target must be at least the reorder point. Blank or invalid inputs produce a warning. The calculator sends no entries and does not save them. It does not forecast demand, choose thresholds, account for delivery timing, keep an inventory ledger or place orders.

The screenshots contain invented example records. Paid workbook files are **not included or licensed by this repository**. Workbook availability and compatibility inquiries go through the live page; checkout is not available in this demo.

The included free demo files use the [MIT License](LICENSE), attributed to First Dollar Operations contributors. This distribution experiment establishes neither sales nor proven buyer demand. It was adapted from the existing public Site source at commit `e57d28a74f80f6b7c100381384429352b9b2ab09`; the calculator JavaScript is unchanged.
