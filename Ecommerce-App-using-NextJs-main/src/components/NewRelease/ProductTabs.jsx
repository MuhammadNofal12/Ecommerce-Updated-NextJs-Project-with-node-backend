"use client";

export default function ProductTabs({ tabs, activeTab, setActiveTab }) {
  return (
    <ul className="nr-tabs">
      {tabs.map((tab) => (
        <li key={tab.id} className={activeTab === tab.id ? "active" : ""}>
          <button type="button" onClick={() => setActiveTab(tab.id)}>
            {tab.label}
          </button>
        </li>
      ))}
    </ul>
  );
}
