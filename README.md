# Can you beat my AI coffee shop manager?

**Dark Roast Tech · Opening day at Dark Roast**

Just watching? Imagine your second customer walks out over a $5 Americano. Would you lower the price for everyone? You can try both prices in Price lab. Renaming the shop is optional.

**Take over one shop for opening day.** Your goal is to beat $505.46 in operating profit with the same 247 simulated visitors. You start with $10,000 in working cash. The shop is already built.

### Start here

1. On a computer, open [AI Coffee Lab on GitHub](https://github.com/johnnyHwang1902/ai-coffee-lab-en). Click the green **Code** button, then **Download ZIP**. You only need one download.
2. Unzip the file. On macOS double-click the ZIP. On Windows right-click it and choose **Extract All**. Open **ai-coffee-lab-en-main**.
3. Double-click **cafe.html** in that folder to open the English shop in a desktop browser with WebGL 2. No install or account needed to play.
4. Drag the floor to look around. **Build** replays the construction. To make your own copy with a different name, see **Make your own sign** below. Otherwise, jump straight to **Manager**.

### Pick your route

- **Just play:** Open **cafe.html** and choose **Manager → Use video plan**. Then pick **Open shop** or **Day report**. You can do this offline.
- **Bring your own AI:** Copy the brief into your usual chat. Skip **Ask Codex** unless you already use the Codex command line.
- **Change the sign:** The **Build** button replays construction. To actually generate a renamed copy, follow **Make your own sign** below. This step is optional.

### Play along

1. Open **cafe.html**. Drag the floor to orbit, scroll to zoom, or press **Build** for a six-stage replay of how the Three.js scene fits together.
2. Choose **Manager → Copy brief**. In a new AI chat paste only that brief. No guest list, source code or answers. Copy the entire JSON reply including the opening and closing braces. Return to the right-hand box and click **Apply plan**. Check the bottom strip for the price, number of trays and staffing choice. A malformed reply stays in the box for corrections. Ask the model to return only the requested fields at the allowed prices. If copying is blocked, select the text and press Command+C or Ctrl+C.
3. Press **Open shop**. Change the speed or use **Day report** to jump to closing. Write down your profit before changing the plan. A fresh AI response can differ from the one in the video. The numbers are calculated by the simulator. The AI makes one decision before opening and never gets to set its score. An external AI service may count toward your plan. Opening the HTML alone never calls one.
4. **Manager → Use video plan** loads the original recorded decision. It does not contact a model. Check **Day report** for 196 orders and $505.46 in profit. All 247 people arrive in both runs. Your response may differ. Reloading resets an unsaved run.
5. Compare **Guest 1** and **Guest 2**. One pays $11 including a pastry. The other has a $4.60 drink budget. Try **Price lab → Try two guests** at $5 and then $4.50. The $11 and $15 totals are revenue before expenses. Click **Watch Guest 2 at this price** to see what changes. The replay doesn't overwrite the plan.
6. Return to **Price lab**, choose $4.50 again and press **Run full day**. With the video plan and default costs expect 207 sales and $528.09 operating profit, a $22.63 increase. Open **Traffic and costs** for your own assumptions. Keep the original seed AND 100% traffic to use the original guest list. **index.html** opens the same shop directly in Price lab.

Guest replays isolate one visitor and slow down key actions. Full days are sped up. The report lists every guest. This lesson covers **one shop and day one**. The three-store, thirty-day contest in the episode used separate historical logs.

### Change your customers

1. In **Price lab → Traffic and costs**, note the **Guest seed** and **Traffic %**. Think of a seed as a replay code. Save both numbers to bring the same guests back. The first two rows show arrival time, drink, drink budget and maximum wait (minutes and seconds).
2. Click **New crowd** to draw another group. Try **80** for a quieter day. It changes expected traffic across the day. Hourly rounding means the final count need not be exactly 80% of the original.
3. Click **Run full day** at $4.50. Write down operating profit. Change just the price to $5.00 and run again. Compare the two profit figures, not the change against the original plan. Don't reshuffle between prices. **Reset test** restores seed 785585447 and 100% traffic. With the video plan, run again at $5 for 247 visitors and $505.46 profit.
4. These controls affect the full-day test only. The two-guest replay and 3D opening day keep the original list. The separate 30-day experiment generated a new group each day and gave all three shops that day's identical list, including the arrival times.

**Replay the example in this video.** Choose **Use video plan** in Manager first. In Price lab, type **3874135138** under Guest seed and set Traffic to **80**. Press Run full day twice, changing only the Americano price. If you click New crowd instead, expect different results.

| Americano | Visitors | Sales | Operating profit |
|---|---:|---:|---:|
| $4.50 | 194 | 157 | $268.47 |
| $5.00 | 194 | 151 | $270.27 |

The lower price sold six more drinks but left $1.80 less at closing. With the original crowd, it earned $22.63 more. Which price works better for your crowd?

Want to change the assumptions? In a copy of the kit, open **workshop/operations.js**. In **base**, **hours** gives expected traffic from 8 a.m. to 4 p.m. by hour, **low/high** are wait limits in seconds (180–600), **budget** is the offset in cents and **spread** controls budget variation. In **traffic**, the draw under .12 gets espresso, under .46 gets an Americano and the rest get lattes. The day-one volume multiplier is .9. Hourly counts vary by up to 21%. Run `node build.mjs` and open **my-cafe.html**. Use a new seed for custom guests. The saved day-one list in guests.json is the control and does not change. Keep the experiment's other settings fixed when comparing prices.

### Optional • Make your own sign

Install [Node.js 20 or newer](https://nodejs.org/en/download). Work in a copy of the extracted folder. You have three ways to run the same build. Use just one. After trying your new sign, return to the original cafe.html tab to follow the rest of the video.

- **With Codex** open the folder and paste [build-prompt.txt](build-prompt.txt). It asks Codex to change shop.json and generate my-cafe.html. It uses your account allowance.
- **Local tools shown in the video** open Terminal at this folder on macOS (Finder → View → Show Path Bar, then Control-click the ai-coffee-lab-en-main folder in the path bar → Open in Terminal), or open Terminal in this folder on Windows (right-click inside the folder → Open in Terminal). Run the following command and open the printed local address in your browser.

```sh
node studio.mjs
```

If the terminal says it cannot find studio.mjs, check that the current folder contains studio.mjs next to cafe.html.

Type Morning under **Build a copy** and click **Run build → Open my-cafe.html**. This changes shop.json and replaces my-cafe.html. Save previous copies if needed. The supplied cafe.html and video-plan.json remain untouched. Leave Terminal open while using local tools. Control+C stops the server.

- **By hand** edit the name in shop.json, then run `node build.mjs`. Moving furniture is optional. Edit workshop/src/04-dining.js, then inside workshop run `npm install` and `node pack.mjs`. Return to the English folder and run `node build.mjs`. The prebuilt bundle already includes Three.js and its license.

### Optional • Use my local Codex workflow

The **Ask Codex** tab in Local tools is a small interface in this kit. It is not the ChatGPT website. This path requires [Codex CLI](https://developers.openai.com/codex/cli/) installed and signed in. Check `codex --version` and `codex login status`. The first path above, copying the brief into your own chat, works without the CLI.

Paste the unchanged brief in **Ask Codex** and click **Send to Codex** once. It runs `node manager.mjs --ask` using your CLI allowance. Only the fixed English opening brief is supplied as the task in a fresh temporary folder. Never enter a key. A successful call writes decision.json, rebuilds my-cafe.html and returns the reply. Click **Copy reply**. If the browser selects the text, press Ctrl+C on Windows or Command+C on Mac. Then paste into **Manager → Apply plan** in the original tab. If the CLI isn't compatible, paste manually instead. Rename decision.json before another call. To rebuild from a saved reply without another call, run `node build.mjs --decision`. Don't commit local decisions.

### What's being measured

The cashier and barista work two shifts including setup and close. Optional help costs $60 for three hours. Sales pay for supplies used, spoiled goods, wages, rent and utilities, and card fees. Unused, storable stock is an asset. Closing cash and profit differ. Setup, equipment, taxes, owner pay and repeat visits aren't modeled. The budgets, wait times and traffic are assumptions, not predictions for a real shop.

[Opening brief](opening-brief.txt) gives the constraints. [Video plan](video-plan.json) preserves the original numeric values and translates the explanation. [Guests](guests.json) were simulated with seed 785585447. Times are seconds after 8 AM. Money fields are cents. The engine checks price, stock and patience in order. A missing pastry doesn't prevent a drink sale.

Menu and operating references used in developing the experiment include [Moe Coffee](https://moecoffee.coffee/order/moe-coffee-kanas-st-4195-suite-104-kanas-st), [Square](https://squareup.com/us/en/press/fall-restaurant-report-2024) and [Perfect Daily Grind](https://perfectdailygrind.com/2019/05/a-cafe-owners-guide-to-scheduling/). The simulation is our own.
