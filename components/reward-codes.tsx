"use client";

import Link from "next/link";
import { useState } from "react";

const offers = [["10000LIKES", "Developer listing", "5 Star Spins, 3 Growth Potions and 30 minutes of double luck"], ["5000LIKES", "Community report", "5 Star Spins, 3 Growth Potions and double Luck for 30 minutes"], ["2000LIKES", "Community report", "5 Star Spins and 30 minutes of luck. Reports differ on 3 or 4 Growth Potions."]];

export function RewardCodes({ home = false }: { home?: boolean }) {
  const [message, setMessage] = useState("");
  async function copy(code: string) {
    try {
      await navigator.clipboard.writeText(code);
      setMessage(code + " copied");
    } catch {
      setMessage("Select the code and copy it manually.");
    }
  }

  return (
    <div id="reward-codes" style={{display:"grid", gap:10, marginBlock:16, minWidth:0, textAlign:"left"}}>
      <strong>Roll the World codes</strong>
      {offers.map(([code, source, reward]) => (
        <div key={code} style={{display:"flex", flexWrap:"wrap", alignItems:"center", gap:10, padding:12, borderRadius:12, border:"1px solid #8694ab77"}}>
          <code style={{fontSize:"1rem", overflowWrap:"anywhere", userSelect:"all", fontWeight:750}}>{code}</code>
          <button type="button" aria-label={"Copy " + code} style={{background:"#f6c974", color:"#172134", borderRadius:8, padding:"9px 14px", cursor:"pointer", fontWeight:700}} onClick={() => copy(code)}>Copy</button>
          <small style={{flex:"1 1 175px", lineHeight:1.55}}>{source} · {reward}</small>
        </div>
      ))}
      <span role="status" aria-live="polite">{message}</span>
      <small>Checked December 26, 2026. Redemption untested. Use the Shop. Count four zeros in 10000LIKES.</small>
      {home ? <Link style={{textDecoration:"underline"}} href="/codes/">Redemption steps and reward details</Link> :
        <p>Planning a reset after using a potion? Read <Link style={{textDecoration:"underline"}} href="/guides/stars-rebirths/">what changes when you make a star</Link>.</p>}
    </div>
  );
}

