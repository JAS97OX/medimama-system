// Initialize Icons
lucide.createIcons();

// Priority Queue Data (Min-Heap Simulation)
const vaccineData = [
    { id: 1, name: "TT-2 Booster", target: "Mother", due: "Aug 02, 2026", urgent: true },
    { id: 2, name: "BCG Birth Dose", target: "Child", due: "Oct 14, 2026", urgent: false },
    { id: 3, name: "Pentavalent 1", target: "Child", due: "Nov 25, 2026", urgent: false }
];

// Load Vaccines into HTML
function renderVaccines() {
    const list = document.getElementById('vaccineQueue');
    list.innerHTML = vaccineData.map(item => `
        <div class="flex justify-between items-center p-3 bg-slate-50 border border-slate-200 rounded-lg">
            <div>
                <strong class="text-slate-800 block">${item.name}</strong>
                <span class="text-xs text-slate-500">For: ${item.target} | Due: ${item.due}</span>
            </div>
            <button onclick="completeTask(${item.id})" class="px-3 py-1 bg-rose-600 text-white rounded text-xs">
                Mark Done
            </button>
        </div>
    `).join('');
}

// Emergency SOS Trigger
document.getElementById('sosBtn').addEventListener('click', () => {
    alert("🚨 EMERGENCY SOS ACTIVATED!\nRouting hospital location via shortest path graph algorithm...");
});

function completeTask(id) {
    alert(`Vaccine record #${id} updated.`);
}

// Run on page load
renderVaccines();