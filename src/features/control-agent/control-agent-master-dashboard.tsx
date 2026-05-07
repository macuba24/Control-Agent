const MASTER_PAGE = String.raw`<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Control Agent | Master Console</title>
    <link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=JetBrains+Mono:wght@400;700&family=Inter:wght@400;700;900&display=swap" rel="stylesheet">
    <style>
        :root {
            --bg: #06090E;
            --card: #0F1724;
            --red: #DC2626;
            --blue: #3B82F6;
            --green: #10B981;
            --text: #EDF2F7;
            --text-muted: #A0AEC0;
            --border: rgba(255, 255, 255, 0.08);
        }

        body { background-color: var(--bg); color: var(--text); font-family: 'Inter', sans-serif; margin: 0; line-height: 1.6; }
        h1, h2, h3, .bebas { font-family: 'Bebas Neue', sans-serif; text-transform: uppercase; letter-spacing: 1px; }
        .mono { font-family: 'JetBrains Mono', monospace; }
        nav { padding: 20px 5%; display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--border); position: sticky; top:0; background: var(--bg); z-index: 100; }
        .logo { font-size: 24px; font-weight: 900; }
        .nav-links a { color: var(--text); text-decoration: none; margin-left: 30px; font-size: 14px; font-weight: bold; }
        .hero { padding: 100px 5% 60px; text-align: center; background: radial-gradient(circle at top, rgba(220, 38, 38, 0.15), transparent); }
        .hero h1 { font-size: clamp(60px, 12vw, 120px); line-height: 0.85; margin: 0; }
        .hero h1 span { color: var(--red); }
        .ticker-box { margin-top: 40px; border: 1px solid var(--red); display: inline-block; padding: 10px 20px; border-radius: 4px; }
        .ticker-val { color: var(--red); font-size: 32px; font-weight: bold; display: block; }
        .console-container { max-width: 1200px; margin: 60px auto; background: #080C14; border: 1px solid var(--border); border-radius: 12px; padding: 40px; box-shadow: 0 50px 100px rgba(0,0,0,0.5); }
        .console-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 30px; border-bottom: 1px solid var(--border); padding-bottom: 20px; }
        .status-badge { background: rgba(16, 185, 129, 0.1); color: var(--green); padding: 5px 12px; border-radius: 4px; font-size: 12px; font-weight: bold; }
        .d-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 20px; }
        .d-card { background: var(--card); border: 1px solid var(--border); padding: 25px; border-radius: 8px; position: relative; }
        .d-step { color: var(--blue); font-size: 12px; font-weight: bold; margin-bottom: 10px; }
        .d-title { font-size: 18px; font-weight: 900; margin-bottom: 15px; }
        .d-meta { font-size: 12px; color: var(--text-muted); display: flex; justify-content: space-between; }
        .d-meta b { color: #fff; }
        .badge-alert { position: absolute; top: 10px; right: 10px; background: var(--red); color: white; font-size: 10px; padding: 2px 8px; border-radius: 4px; }
        .founder-section { display: grid; grid-template-columns: 1fr 1fr; gap: 60px; max-width: 1200px; margin: 100px auto; padding: 0 5%; align-items: center; }
        .founder-img { background: var(--card); aspect-ratio: 1; border-radius: 12px; border: 1px solid var(--red); display: flex; align-items: center; justify-content: center; color: var(--text-muted); }
        .founder-quote { font-size: 24px; font-style: italic; border-left: 4px solid var(--red); padding-left: 30px; margin: 40px 0; }
        .pricing-section { padding: 100px 5%; max-width: 1200px; margin: 0 auto; text-align: center; }
        .p-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(350px, 1fr)); gap: 30px; margin-top: 60px; }
        .p-card { background: var(--card); border: 1px solid var(--border); padding: 50px; border-radius: 16px; text-align: left; transition: 0.3s; }
        .p-card.featured { border: 2px solid var(--red); transform: scale(1.05); }
        .p-price { font-size: 50px; font-family: 'Bebas Neue'; margin: 20px 0; }
        .p-price span { font-size: 18px; color: var(--text-muted); font-family: 'Inter'; }
        .btn { background: var(--red); color: white; text-decoration: none; padding: 20px 40px; border-radius: 6px; font-family: 'Bebas Neue'; font-size: 24px; display: inline-block; transition: 0.3s; text-align: center; border: none; cursor: pointer; }
        .btn:hover { transform: translateY(-3px); box-shadow: 0 10px 20px rgba(220, 38, 38, 0.4); }
        .btn-ghost { background: transparent; border: 1px solid var(--red); margin-left: 10px; }
        .audit-form { max-width: 800px; margin: 100px auto; background: var(--card); padding: 60px; border-radius: 16px; border: 1px solid var(--red); }
        .form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-top: 30px; }
        input, select { background: #000; border: 1px solid #333; color: white; padding: 15px; border-radius: 6px; width: 100%; box-sizing: border-box; }
        @media (max-width: 900px) { .founder-section, .form-grid { grid-template-columns: 1fr; } .p-card.featured { transform: none; } }
    </style>
</head>
<body>
    <nav>
        <div class="logo mono">CONTROL AGENT</div>
        <div class="nav-links">
            <a href="#works">How it works</a>
            <a href="#audit">Free Audit</a>
            <a href="https://control-agent-zaibs5cxq-macuba24s-projects.vercel.app/" class="btn" style="padding: 10px 20px; font-size: 16px;">Open Dashboard →</a>
        </div>
    </nav>
    <header class="hero">
        <div class="mono" style="color: var(--red); margin-bottom: 20px;">[ INDUSTRY LOSSES THIS HOUR ]</div>
        <div class="ticker-box">
            <span class="ticker-val mono">$1,540,491</span>
        </div>
        <h1>IT'S <span>2:47 AM.</span><br>YOUR LINE IS DOWN.<br>SAP SHOWS NOTHING.</h1>
        <p style="font-size: 24px; max-width: 800px; margin: 40px auto; color: var(--text-muted);">
            While SAP is "syncing" — you're losing <b style="color:var(--red)">$833 every minute</b>. 
            Control Agent closes the gap between ERP lag and shop floor reality.
        </p>
        <div style="margin-top: 50px;">
            <a href="#audit" class="btn">Get My Free Audit →</a>
            <a href="https://control-agent-zaibs5cxq-macuba24s-projects.vercel.app/" class="btn btn-ghost">Open Dashboard ↗</a>
        </div>
        <div class="mono" style="margin-top: 40px; font-size: 12px; color: var(--text-muted);">
            ✓ IATF 10.2 compliant &nbsp; ✓ Live in 15 min &nbsp; ✓ No Sales Call
        </div>
    </header>
    <section class="console-container">
        <div class="console-header">
            <div>
                <h2 style="margin:0">Master Console</h2>
                <div class="mono" style="font-size: 12px; color: var(--red);">GLOBAL RISK LEVEL: MEDIUM</div>
            </div>
            <div class="status-badge">IATF 10.2 COMPLIANT</div>
        </div>
        <div class="d-grid">
            <div class="d-card">
                <div class="d-step mono">D1 - IN REVIEW</div>
                <div class="d-title">Establish the Team</div>
                <div class="d-meta">Assignee: <b>S. Weber</b></div>
            </div>
            <div class="d-card">
                <div class="d-step mono">D2 - OPEN</div>
                <div class="d-title">Describe the Problem</div>
                <div class="d-meta">Assignee: <b>M. Chen</b></div>
            </div>
            <div class="d-card" style="border-color: var(--red);">
                <div class="badge-alert">ACTION DUE</div>
                <div class="d-step mono" style="color:var(--red)">D3 - ACTION DUE</div>
                <div class="d-title">Interim Containment</div>
                <div class="d-meta">Assignee: <b>K. Novak</b></div>
            </div>
            <div class="d-card">
                <div class="d-step mono">D4 - PENDING</div>
                <div class="d-title">Root Cause Analysis</div>
                <div class="d-meta">Assignee: <b>A. Fischer</b></div>
            </div>
        </div>
        <div style="text-align: center; margin-top: 40px;">
            <a href="https://control-agent-zaibs5cxq-macuba24s-projects.vercel.app/" class="btn" style="background: transparent; border: 1px solid var(--border);">Open Live Dashboard ↗</a>
        </div>
    </section>
    <section class="founder-section">
        <div class="founder-img">
            [ YOUR PHOTO HERE ]
        </div>
        <div>
            <div class="mono" style="color: var(--red);">// Founder</div>
            <h2 style="font-size: 50px; margin: 10px 0;">RAINER HAMPICKE</h2>
            <div class="mono" style="font-size: 14px;">Mechanical Engineer · Automotive PM · 20+ Years Tier-1</div>
            <p class="founder-quote">
                "I don't want to sell you software. I want to give you back the sleep I lost."
            </p>
            <p style="color: var(--text-muted); font-size: 18px;">
                I've been there. I've felt the pressure of a standing production line and the chaos of missing SAP data at 2 AM. Control Agent wasn't born in a lab — it was born on the shop floor during a midnight shift.
            </p>
        </div>
    </section>
    <section class="pricing-section">
        <h2 style="font-size: 60px;">Choose Your Protection Level</h2>
        <div class="p-grid">
            <div class="p-card">
                <div class="mono" style="color: var(--blue);">// Single Plant</div>
                <h3 class="p-name">Pilot</h3>
                <div class="p-price">$12k <span>/ billed annually</span></div>
                <ul style="color: var(--text-muted); padding-left: 20px;">
                    <li>Real-time 2:47 AM alerts</li>
                    <li>8D Traceability (IATF 10.2)</li>
                    <li>SAP integration audit included</li>
                </ul>
                <a href="#audit" class="btn btn-ghost" style="width: 100%; box-sizing: border-box;">Request Audit →</a>
            </div>
            <div class="p-card featured">
                <div class="mono" style="color: var(--red);">// Most Popular</div>
                <h3 class="p-name">Enterprise</h3>
                <div class="p-price">$24k <span>/ billed annually</span></div>
                <ul style="color: var(--text-main); padding-left: 20px;">
                    <li>Multi-plant intelligence</li>
                    <li>Cross-border risk mapping</li>
                    <li>All three agents active (Supply, Flow, Quality)</li>
                </ul>
                <a href="#audit" class="btn" style="width: 100%; box-sizing: border-box;">Request Audit →</a>
            </div>
        </div>
    </section>
    <section id="audit" class="audit-form">
        <h2 style="font-size: 45px; text-align: center; margin: 0;">Request Your Free Audit</h2>
        <p class="mono" style="text-align: center; color: var(--text-muted);">// Free · No commitment · Response within 48h</p>
        <form action="https://formspree.io/f/mqakppov" method="POST">
            <div class="form-grid">
                <input type="text" name="first_name" placeholder="First Name *" required>
                <input type="text" name="last_name" placeholder="Last Name *" required>
            </div>
            <input type="email" name="email" placeholder="Company Email *" required style="margin-top:20px;">
            <div class="form-grid">
                <select name="role" required>
                    <option value="">Select Role</option>
                    <option value="Plant Manager">Plant Manager</option>
                    <option value="Quality Manager">Quality Manager</option>
                </select>
                <input type="number" name="hourly_cost" placeholder="Hourly Cost if Line Stops (USD)">
            </div>
            <button type="submit" class="btn" style="width: 100%; margin-top: 30px;">Request My Free Audit →</button>
        </form>
    </section>
    <footer style="padding: 60px 5%; border-top: 1px solid var(--border); text-align: center; color: var(--text-muted); font-size: 12px;" class="mono">
        HOSTED US-WEST · SOC2 · IATF 16949 · MADE FOR AUTOMOTIVE EXCELLENCE
    </footer>
</body>
</html>`;

export function ControlAgentMasterDashboard() {
  return (
    <iframe
      title="Control Agent Master Console"
      srcDoc={MASTER_PAGE}
      style={{ width: "100%", height: "100vh", border: "none", display: "block" }}
    />
  );
}
