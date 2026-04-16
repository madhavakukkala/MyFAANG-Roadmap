const fs = require('fs');

const filePath = 'src/App.jsx';
let content = fs.readFileSync(filePath, 'utf8');

// 1. imports
content = content.replace('import { useState } from "react";', 'import { useState, useEffect } from "react";');

// 2. dailySchedule
const oldSchedule = `const dailySchedule = [
  { time: "5:30 AM", duration: "30 min", activity: "Wake up + morning routine", type: "personal" },
  { time: "6:00 AM", duration: "1.5 hrs", activity: "Gym", type: "personal" },
  { time: "7:30 AM", duration: "30 min", activity: "Breakfast + quick review of yesterday's notes", type: "study" },
  { time: "8:00 AM", duration: "2 hrs", activity: "DEEP LEARNING BLOCK — New concept/topic", type: "study" },
  { time: "10:00 AM", duration: "15 min", activity: "Break + hydrate", type: "break" },
  { time: "10:15 AM", duration: "1.75 hrs", activity: "CODING BLOCK — LeetCode problems (focused)", type: "study" },
  { time: "12:00 PM", duration: "1 hr", activity: "Lunch + rest (no screens)", type: "break" },
  { time: "1:00 PM", duration: "2 hrs", activity: "Freelance graphic design work", type: "work" },
  { time: "3:00 PM", duration: "2.5 hrs", activity: "PROJECT / DEV WORK or CS Fundamentals", type: "study" },
  { time: "5:30 PM", duration: "1 hr", activity: "CONTENT CREATION — Write post/record reel", type: "content" },
  { time: "6:30 PM", duration: "1 hr", activity: "Revision block — flashcards, notes review, weak topics", type: "study" },
  { time: "7:30 PM", duration: "1.5 hrs", activity: "Dinner + free time / walk", type: "personal" },
  { time: "9:00 PM", duration: "1 hr", activity: "Family time (FIXED — NO EXCEPTIONS)", type: "personal" },
  { time: "10:00 PM", duration: "2 hrs", activity: "Relationship time (FIXED)", type: "personal" },
  { time: "12:00 AM", duration: "7 hrs", activity: "Sleep (NON-NEGOTIABLE)", type: "personal" },
];`;

const newSchedule = `const dailySchedule = [
  { time: "5:30 AM", duration: "30 min", activity: "Wake up + morning routine", type: "personal" },
  { time: "6:00 AM", duration: "1.5 hrs", activity: "Gym", type: "personal" },
  { time: "7:30 AM", duration: "30 min", activity: "Breakfast + quick review of yesterday's notes", type: "study" },
  { time: "8:00 AM", duration: "2 hrs", activity: "DEEP LEARNING BLOCK — New concept/topic", type: "study" },
  { time: "10:00 AM", duration: "15 min", activity: "Break + hydrate", type: "break" },
  { time: "10:15 AM", duration: "1.75 hrs", activity: "CODING BLOCK — LeetCode problems (focused)", type: "study" },
  { time: "12:00 PM", duration: "1 hr", activity: "Lunch + rest (no screens)", type: "break" },
  { time: "1:00 PM", duration: "2 hrs", activity: "Freelance graphic design work", type: "work" },
  { time: "3:00 PM", duration: "2.5 hrs", activity: "PROJECT / DEV WORK or CS Fundamentals", type: "study" },
  { time: "5:30 PM", duration: "1 hr", activity: "CONTENT CREATION — Write post/record reel", type: "content" },
  { time: "6:30 PM", duration: "1 hr", activity: "Revision block — flashcards, notes review, weak topics", type: "study" },
  { time: "7:30 PM", duration: "1 hr", activity: "Dinner + free time / walk", type: "personal" },
  { time: "8:30 PM", duration: "1 hr", activity: "Family + Relationship time (FIXED)", type: "personal" },
  { time: "9:30 PM", duration: "1 hr", activity: "Reading / Wind down (NO SCREENS)", type: "personal" },
  { time: "10:30 PM", duration: "7 hrs", activity: "Sleep (NON-NEGOTIABLE)", type: "personal" },
];`;
content = content.replace(oldSchedule, newSchedule);

// 3. States
const oldStates = `export default function App() {
  const [activeTab, setActiveTab] = useState("Overview");
  const [expandedMonth, setExpandedMonth] = useState(null);`;

const newStates = `export default function App() {
  const [activeTab, setActiveTab] = useState("Overview");
  const [expandedMonth, setExpandedMonth] = useState(null);
  const [activeCalendarMonth, setActiveCalendarMonth] = useState(1);

  const [checkedItems, setCheckedItems] = useState(() => {
    try {
      const saved = localStorage.getItem("dsaChecklist");
      return saved ? JSON.parse(saved) : {};
    } catch (e) {
      return {};
    }
  });

  useEffect(() => {
    localStorage.setItem("dsaChecklist", JSON.stringify(checkedItems));
  }, [checkedItems]);

  const toggleCheck = (id) => {
    setCheckedItems(prev => ({ ...prev, [id]: !prev[id] }));
  };`;
content = content.replace(oldStates, newStates);

// 4. Resources Link
const oldResourceLink = `<div style={{ color: COLOR.textMuted, fontSize: 13 }}>{item.url}</div>`;
const newResourceLink = `<div style={{ color: COLOR.textMuted, fontSize: 13 }}>
                            <a href={item.url.startsWith("http") ? item.url : "https://" + item.url} target="_blank" rel="noreferrer" style={{ color: COLOR.textMain, textDecoration: "underline", textUnderlineOffset: 4 }}>
                              {item.url}
                            </a>
                          </div>`;
content = content.split(oldResourceLink).join(newResourceLink);

// 5. Replace block from {activeTab === "Content Calendar" to {activeTab === "Checklist"
const cCalStartStr = \`        {/* CONTENT CALENDAR */}\`;
const clsStartStr = \`        {/* CHECKLIST */}\`;

let cCalStart = content.indexOf(cCalStartStr);
let clsStart = content.indexOf(clsStartStr);

let preCal = content.substring(0, cCalStart);
let postCal = content.substring(clsStart);

const newCalContent = \`        {/* CONTENT CALENDAR */}
        {activeTab === "Content Calendar" && (
          <div>
            <SectionTitle>7-Month Visibility Matrix</SectionTitle>
            <Card style={{ borderTop: \\\`4px solid \\\${COLOR.textMain}\\\` }}>
              <div style={{ fontSize: 16, lineHeight: 1.6, color: COLOR.textMuted }}>
                <strong style={{ color: COLOR.textMain }}>Execute the Feynman Method publicly.</strong> Pick the current month below to see daily content prompts mapped accurately to your weekly topics.
              </div>
            </Card>

            <div style={{ display: 'flex', gap: 12, marginTop: 40, overflowX: 'auto', paddingBottom: 16 }}>
              {months.map(m => (
                 <button key={m.num} onClick={() => setActiveCalendarMonth(m.num)} style={{ padding: '12px 24px', borderRadius: 32, border: \\\`1px solid \\\${COLOR.grayBorder}\\\`, background: activeCalendarMonth === m.num ? COLOR.textMain : COLOR.white, color: activeCalendarMonth === m.num ? COLOR.white : COLOR.textMain, cursor: 'pointer', whiteSpace: 'nowrap', fontWeight: 600, fontSize: 14, transition: 'all 0.2s', fontFamily: 'inherit' }}>Month {m.num}</button>
              ))}
            </div>

            <div style={{ marginTop: 24 }}>
              {months.find(m => m.num === activeCalendarMonth)?.weeks.map(w => (
                <div key={w.week} style={{ marginBottom: 64 }}>
                   <div style={{ fontSize: 20, fontWeight: 700, color: COLOR.textMain, marginBottom: 24, paddingBottom: 16, borderBottom: \\\`1px dotted \\\${COLOR.grayBorder}\\\`, letterSpacing: "-1px" }}>Week {w.week} <span style={{ fontFamily: "'Victor Serif', serif", fontStyle: "italic", fontWeight: 400, color: COLOR.textMuted, marginLeft: 8 }}>— {w.focus}</span></div>
                   <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 16 }}>
                     {contentCalendar.map((d, i) => {
                       const topicToMention = w.topics[i % w.topics.length];
                       return (
                         <div key={i} style={{ display: "flex", alignItems: "stretch", background: COLOR.white, border: \\\`1px solid \\\${COLOR.grayBorder}\\\`, borderRadius: 12, overflow: "hidden" }}>
                           <div style={{ width: 120, background: COLOR.grayLight, padding: "24px", display: "flex", alignItems: "center", justifyContent: "center", borderRight: \\\`1px solid \\\${COLOR.grayBorder}\\\` }}>
                              <span style={{ fontWeight: 700, fontSize: 16, color: COLOR.textMain }}>{d.day}</span>
                           </div>
                           <div style={{ padding: "24px 32px", flex: 1, display: "flex", flexDirection: "column", gap: 8, justifyContent: "center" }}>
                              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                                <span style={{ fontSize: 18, fontWeight: 600, color: COLOR.textMain, letterSpacing: "-0.5px" }}>{d.theme}</span>
                                <span style={{ fontSize: 11, fontWeight: 700, background: COLOR.grayLight, padding: "4px 12px", borderRadius: 16, color: COLOR.textMuted, letterSpacing: "1px", textTransform: 'uppercase' }}>{d.platform}</span>
                              </div>
                              <div style={{ fontSize: 14, color: COLOR.textMuted }}>Format: {d.format}</div>
                              <div style={{ fontSize: 15, fontFamily: "'Victor Serif', serif", fontStyle: "italic", color: COLOR.accent, marginTop: 4 }}>
                                 "{d.day === 'Monday' || d.day === 'Friday' ? \\\`Reflecting on \\\${topicToMention}. \\\` : ''}{d.example}"
                              </div>
                           </div>
                         </div>
                       )
                     })}
                   </div>
                </div>
              ))}
            </div>
          </div>
        )}

`;
content = preCal + newCalContent + postCal;

// 6. Replace block from {/* CHECKLIST */} to end of that div
let clsStart2 = content.indexOf(clsStartStr);
let theEndStr = \`      </div>
    </div>
  );
}\`;
let clsEnd2 = content.indexOf(theEndStr);

let preCls = content.substring(0, clsStart2);

const newChecklistContent = \`        {/* CHECKLIST */}
        {activeTab === "Checklist" && (
          <div>
            <SectionTitle>7-Month Progression Protocol</SectionTitle>
            <Card style={{ background: COLOR.grayLight, border: "none", padding: 24, marginBottom: 40 }}>
              <div style={{ fontSize: 15, color: COLOR.textMuted, lineHeight: 1.6 }}>Your progress checks are <strong style={{ color: COLOR.textMain }}>saved securely in your browser's local state.</strong> Verify everything before moving to the next month to ensure continuous systemic growth.</div>
            </Card>

            {months.map(m => (
              <div key={m.num} style={{ background: COLOR.white, border: \\\`1px solid \\\${COLOR.grayBorder}\\\`, borderRadius: 16, padding: 32, marginBottom: 32, boxShadow: "0 4px 24px rgba(17,17,17,0.02)" }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 16 }}>
                   <div style={{ fontWeight: 700, color: COLOR.textMain, fontSize: 22, letterSpacing: "-0.5px" }}>Month 0{m.num}</div>
                   <div style={{ fontSize: 14, fontFamily: "'Victor Serif', serif", fontStyle: "italic", color: COLOR.accent }}>{m.title}</div>
                </div>
                
                {m.weeks.map(w => (
                  <div key={w.week} style={{ marginTop: 24, paddingLeft: 16, borderLeft: \\\`1px dotted \\\${COLOR.grayBorder}\\\` }}>
                     <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: "1px", color: COLOR.textMuted, textTransform: "uppercase", marginBottom: 16 }}>Week {w.week} — {w.focus}</div>
                     <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                        {w.topics.map((t, i) => {
                          const id = \\\`m\${m.num}-w\${w.week}-t\${i}\\\`;
                          const isChecked = checkedItems[id];
                          return (
                            <label key={id} style={{ display: 'flex', alignItems: 'flex-start', gap: 16, cursor: 'pointer', transition: 'all 0.2s', opacity: isChecked ? 0.5 : 1 }}>
                              <div onClick={() => toggleCheck(id)} style={{ marginTop: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', width: 22, height: 22, border: \\\`2px solid \\\${isChecked ? COLOR.textMain : COLOR.textMuted}\\\`, background: isChecked ? COLOR.textMain : 'transparent', borderRadius: 4, transition: 'all 0.2s', flexShrink: 0 }}>
                                 {isChecked && <span style={{ color: COLOR.white, fontSize: 14, fontWeight: 'bold' }}>✓</span>}
                              </div>
                              <span onClick={() => toggleCheck(id)} style={{ fontSize: 16, color: COLOR.textMain, textDecoration: isChecked ? 'line-through' : 'none', paddingTop: 1 }}>{t}</span>
                            </label>
                          );
                        })}
                     </div>
                  </div>
                ))}
              </div>
            ))}

            <SectionTitle style={{ marginTop: 64 }}>Final Job Readiness Criteria</SectionTitle>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 32, marginBottom: 64 }}>
              {finalChecklist.map((section, i) => (
                <div key={i} style={{ background: COLOR.white, border: \\\`1px solid \\\${COLOR.grayBorder}\\\`, borderRadius: 16, padding: 32 }}>
                  <div style={{ fontWeight: 700, color: COLOR.textMain, marginBottom: 24, fontSize: 18, letterSpacing: "-0.5px" }}>{section.category}</div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                    {section.items.map((item, j) => {
                      const id = \\\`final-\${i}-\${j}\\\`;
                      const isChecked = checkedItems[id];
                      return (
                        <label key={id} style={{ display: 'flex', alignItems: 'flex-start', gap: 16, cursor: 'pointer', transition: 'all 0.2s', opacity: isChecked ? 0.5 : 1 }}>
                          <div onClick={() => toggleCheck(id)} style={{ marginTop: 2, display: 'flex', alignItems: 'center', justifyContent: 'center', width: 20, height: 20, border: \\\`2px solid \\\${isChecked ? COLOR.textMain : COLOR.textMuted}\\\`, background: isChecked ? COLOR.textMain : 'transparent', borderRadius: 4, transition: 'all 0.2s', flexShrink: 0 }}>
                             {isChecked && <span style={{ color: COLOR.white, fontSize: 12, fontWeight: 'bold' }}>✓</span>}
                          </div>
                          <span onClick={() => toggleCheck(id)} style={{ fontSize: 15, lineHeight: 1.5, color: COLOR.textMuted, textDecoration: isChecked ? 'line-through' : 'none', flex: 1 }}>{item}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
            
            <SectionTitle>Failure Vectors</SectionTitle>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {mistakes.map((m, i) => (
                <div key={i} style={{ background: COLOR.white, border: \\\`1px solid \\\${COLOR.grayBorder}\\\`, borderRadius: 12, padding: 24, display: "flex", flexDirection: "column", gap: 12 }}>
                  <div style={{ fontWeight: 700, color: COLOR.accent, fontSize: 15 }}>Risk: {m.mistake}</div>
                  <div style={{ fontSize: 15, color: COLOR.textMain, lineHeight: 1.5 }}>Correction: {m.fix}</div>
                </div>
              ))}
            </div>
          </div>
        )}
\`;

content = preCls + newChecklistContent + \`      </div>
    </div>
  );
}
\`;

fs.writeFileSync(filePath, content);
fs.writeFileSync('../faang_roadmap.jsx', content);
console.log('Update successful!');
