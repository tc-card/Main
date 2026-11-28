export function renderBentoCard(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  // 1. Define Tabs and Content data
  const TABS = [
    {
      id: "visits",
      label: "Visits",
      icon: "fa-chart-line",
      header: "Profile Visits",
      description: "Daily summary of profile opens.",
    },
    {
      id: "clicks",
      label: "Clicks",
      icon: "fa-arrow-pointer",
      badge: "12",
      header: "Link Clicks",
      description: "Domains people clicked most.",
    },
    {
      id: "actions",
      label: "Actions",
      icon: "fa-address-book",
      header: "Contact Actions",
      description: "Emails, phones, and location taps.",
    },
    {
      id: "shares",
      label: "Shares",
      icon: "fa-share-nodes",
      header: "Shares & Copies",
      description: "Times your card was shared.",
    },
  ];

  // 2. Helper to generate the inner content based on active tab
  const getContentHTML = (tabId) => {
    switch (tabId) {
      case "visits":
        return `
          <div class="flex flex-col gap-3 h-full animate-[fadeIn_0.3s_ease-out]">
            <div class="relative p-4 rounded-2xl border border-zinc-800 bg-gradient-to-br from-zinc-900 to-zinc-900/40 overflow-hidden shadow-inner">
              <div class="flex flex-col gap-2 relative z-10">
                <div class="flex items-center justify-between">
                  <span class="text-[10px] font-medium text-zinc-400 uppercase tracking-wider">Total Visits</span>
                  <span class="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full"><i class="fas fa-arrow-up text-[8px] mr-0.5"></i> 12%</span>
                </div>
                <div class="flex flex-col gap-0.5">
                  <span class="text-2xl font-bold tracking-tight text-white">1,248</span>
                </div>
                <!-- Mock Bar Chart -->
                <div class="flex items-end gap-1 h-10 mt-2">
                  <div class="w-full bg-orange-500/20 rounded-t-sm" style="height: 30%"></div>
                  <div class="w-full bg-orange-500/30 rounded-t-sm" style="height: 50%"></div>
                  <div class="w-full bg-orange-500/40 rounded-t-sm" style="height: 40%"></div>
                  <div class="w-full bg-orange-500/60 rounded-t-sm" style="height: 70%"></div>
                  <div class="w-full bg-orange-500/80 rounded-t-sm" style="height: 60%"></div>
                  <div class="w-full bg-orange-500 rounded-t-sm" style="height: 90%"></div>
                  <div class="w-full bg-orange-500 rounded-t-sm" style="height: 100%"></div>
                </div>
              </div>
              <div class="absolute -right-4 -bottom-4 opacity-5 scale-150 rotate-12 text-white">
                <i class="fas fa-chart-line text-[80px]"></i>
              </div>
            </div>
            <div class="grid grid-cols-2 gap-3 mt-auto">
              <div class="p-3 rounded-xl border border-zinc-800 bg-zinc-900/50 flex flex-col justify-center">
                <span class="text-[9px] text-zinc-500 uppercase font-semibold mb-1">Unique</span>
                <div class="flex items-center justify-between">
                  <span class="text-sm font-bold text-white">842</span>
                  <i class="fas fa-user text-[12px] text-zinc-600"></i>
                </div>
              </div>
              <div class="p-3 rounded-xl border border-zinc-800 bg-zinc-900/50 flex flex-col justify-center">
                <span class="text-[9px] text-zinc-500 uppercase font-semibold mb-1">Peak Day</span>
                <div class="flex items-center justify-between">
                  <span class="text-sm font-bold text-white">Nov 19</span>
                  <i class="fas fa-calendar text-[12px] text-zinc-600"></i>
                </div>
              </div>
            </div>
          </div>`;

      case "clicks":
        return `
          <div class="flex flex-col h-full not-prose animate-[fadeIn_0.3s_ease-out]">
            <div class="rounded-xl border border-zinc-800 overflow-hidden flex flex-col h-full bg-zinc-900/50">
              <div class="bg-zinc-900 px-3 py-2.5 border-b border-zinc-800 flex items-center justify-between">
                <span class="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">Popular Links</span>
                <i class="fas fa-search text-[10px] text-zinc-500"></i>
              </div>
              <div class="p-2 flex flex-col gap-2">
                ${[
                  { label: "linkedin.com/in/john", count: "450", color: "bg-blue-500", width: "85%" },
                  { label: "portfolio.john.com", count: "210", color: "bg-emerald-500", width: "45%" },
                  { label: "twitter.com/johndoe", count: "120", color: "bg-sky-500", width: "25%" },
                ].map((link) => `
                  <div class="relative overflow-hidden flex items-center justify-between p-2 rounded-lg bg-zinc-900 border border-zinc-800 hover:border-zinc-700 transition-colors group cursor-pointer">
                    <!-- Background progress bar -->
                    <div class="absolute left-0 top-0 bottom-0 ${link.color} opacity-[0.08] transition-all duration-500" style="width: ${link.width}"></div>
                    <div class="flex items-center gap-2 relative z-10">
                      <div class="w-5 h-5 rounded-md bg-zinc-800 border border-zinc-700 flex items-center justify-center">
                        <i class="fas fa-link text-[9px] text-zinc-400"></i>
                      </div>
                      <span class="text-[11px] font-medium text-zinc-200 truncate max-w-[120px]">${link.label}</span>
                    </div>
                    <span class="text-[10px] font-bold text-white relative z-10">${link.count}</span>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>`;

      case "actions":
        return `
          <div class="flex flex-col gap-3 h-full animate-[fadeIn_0.3s_ease-out]">
            <div class="grid grid-cols-2 gap-3">
              ${[
                { title: "Email", desc: "Taps", count: "150", icon: "fa-envelope", color: "text-blue-400", bg: "bg-blue-500/10" },
                { title: "Phone", desc: "Dials", count: "80", icon: "fa-phone", color: "text-emerald-400", bg: "bg-emerald-500/10" },
              ].map((card) => `
                <div class="p-3 rounded-xl border border-zinc-800 bg-zinc-900/50 flex flex-col gap-2 relative overflow-hidden group">
                  <div class="flex items-center gap-2 z-10">
                    <div class="w-6 h-6 rounded-md ${card.bg} ${card.color} flex items-center justify-center">
                      <i class="fas ${card.icon} text-[10px]"></i>
                    </div>
                    <div class="flex flex-col">
                      <span class="text-[10px] font-bold text-white">${card.title}</span>
                      <span class="text-[8px] text-zinc-500 uppercase">${card.desc}</span>
                    </div>
                  </div>
                  <div class="text-lg font-bold text-white z-10 mt-1">${card.count}</div>
                </div>
              `).join('')}
            </div>
            <div class="mt-auto p-3 rounded-xl bg-zinc-900/50 border border-zinc-800 flex items-center justify-between">
              <div class="flex items-center gap-2">
                <div class="w-6 h-6 rounded-md bg-orange-500/10 text-orange-400 flex items-center justify-center">
                  <i class="fas fa-map-marker-alt text-[10px]"></i>
                </div>
                <span class="text-[10px] font-bold text-white">Location Taps</span>
              </div>
              <span class="text-xs font-bold text-white">45</span>
            </div>
          </div>`;

      case "shares":
        return `
          <div class="flex flex-col gap-3 h-full overflow-hidden animate-[fadeIn_0.3s_ease-out]">
            <div class="flex-1 rounded-xl border border-zinc-800 flex flex-col bg-zinc-900/50 overflow-hidden">
              <div class="bg-zinc-900 px-3 py-2.5 border-b border-zinc-800 flex items-center justify-between">
                <span class="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">Engagement Log</span>
                <i class="fas fa-database text-[12px] text-zinc-500"></i>
              </div>
              <div class="flex-1 p-1.5 flex flex-col gap-1">
                ${[
                  { action: "Card Shared", count: "35", type: "Link", icon: "fa-link" },
                  { action: "Details Copied", count: "28", type: "Copy", icon: "fa-copy" },
                  { action: "QR Scanned", count: "112", type: "QR", icon: "fa-qrcode" },
                ].map((item) => `
                  <div class="flex items-center gap-2 p-2 rounded-lg hover:bg-zinc-800/80 transition-colors cursor-pointer group">
                    <div class="w-7 h-7 rounded-lg bg-zinc-800 border border-zinc-700 flex items-center justify-center text-zinc-400 group-hover:text-orange-400 transition-colors">
                      <i class="fas ${item.icon} text-[10px]"></i>
                    </div>
                    <div class="flex flex-col min-w-0 flex-1">
                      <span class="text-[10px] font-medium text-white truncate">${item.action}</span>
                      <span class="text-[8px] text-zinc-500 uppercase">${item.type}</span>
                    </div>
                    <span class="text-[11px] font-bold text-white">${item.count}</span>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>`;
      default:
        return "";
    }
  };

  // 3. Inject the main structure
  container.innerHTML = `
    <div class="flex items-center justify-center w-full antialiased">
      <div class="group relative w-full max-w-xl overflow-hidden rounded-2xl sm:rounded-[1.5rem] border border-zinc-800 bg-[#0c0c0f] shadow-2xl shadow-black/50 transition-all duration-500 hover:-translate-y-1 hover:shadow-orange-500/10">
        
        <!-- Browser Header -->
        <div class="px-4 py-3 bg-[#0c0c0f] border-b border-zinc-800/80 flex items-center relative">
          <div class="flex gap-1.5">
            <div class="w-2.5 h-2.5 rounded-full bg-zinc-800"></div>
            <div class="w-2.5 h-2.5 rounded-full bg-zinc-800"></div>
            <div class="w-2.5 h-2.5 rounded-full bg-zinc-800"></div>
          </div>
          <div class="absolute left-1/2 -translate-x-1/2 flex items-center gap-2 bg-zinc-900/80 px-4 py-1 rounded-md border border-zinc-800/50">
            <i class="fas fa-lock text-[8px] text-zinc-500"></i>
            <span class="text-[10px] text-zinc-400 font-medium tracking-wide">my.tccards.tn/analytics</span>
          </div>
        </div>

        <div class="flex h-[280px] sm:h-[320px]">
          <!-- Sidebar Tabs -->
          <div class="w-28 sm:w-32 border-r border-zinc-800/80 p-2 flex flex-col gap-1 bg-[#09090b]" id="bento-sidebar">
            ${TABS.map((tab) => `
              <button data-tab="${tab.id}" class="bento-tab relative flex items-center gap-2 p-2 rounded-lg text-xs transition-all duration-200 cursor-pointer text-zinc-400 hover:text-white hover:bg-zinc-800/50">
                <i class="fas ${tab.icon} z-20 shrink-0 relative text-[12px] w-4 text-center"></i>
                <span class="truncate z-20 relative font-medium text-[11px]">${tab.label}</span>
                ${tab.badge ? `
                  <span class="ml-auto text-[9px] leading-none py-1 px-1.5 rounded-md tabular-nums transition-all z-20 relative bg-zinc-800 text-zinc-400 border border-zinc-700/50">
                    ${tab.badge}
                  </span>
                ` : ''}
              </button>
            `).join('')}
            
            <div class="mt-auto pt-2 border-t border-zinc-800/50 px-2 pb-1">
              <div class="flex items-center gap-2 text-zinc-500">
                <div class="w-5 h-5 rounded bg-zinc-800 flex items-center justify-center text-[10px] font-bold text-white">JD</div>
                <span class="text-[9px] font-medium truncate">John Doe</span>
              </div>
            </div>
          </div>

          <!-- Main Content Area -->
          <div class="flex-1 bg-[#0c0c0f] p-4 sm:p-5 flex flex-col gap-4 overflow-hidden relative">
            <header class="flex flex-col gap-1">
              <h3 class="text-[11px] font-bold text-white tracking-widest uppercase" id="bento-header">Profile Visits</h3>
              <p class="text-[10px] text-zinc-500 font-medium" id="bento-desc">Daily summary of profile opens.</p>
            </header>

            <div id="bento-content" class="flex-1 overflow-y-auto scrollbar-hide pb-6"></div>

            <!-- Gradient Fade at bottom -->
            <div class="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-[#0c0c0f] to-transparent pointer-events-none z-20"></div>
          </div>
        </div>
      </div>
    </div>
    
    <style>
      @keyframes fadeIn {
        from { opacity: 0; transform: translateY(4px); }
        to { opacity: 1; transform: translateY(0); }
      }
      .bento-tab.active {
        color: #ffffff;
        background-color: #18181b; /* zinc-900 */
      }
      .bento-tab.active i {
        color: #f97316; /* orange-500 */
      }
      .bento-tab.active .badge-active {
        background-color: rgba(249, 115, 22, 0.15) !important;
        color: #fb923c !important;
        border-color: rgba(249, 115, 22, 0.3) !important;
      }
      .bento-tab .active-pill {
        position: absolute;
        left: 0;
        top: 50%;
        transform: translateY(-50%);
        width: 3px;
        height: 0;
        border-radius: 0 4px 4px 0;
        background-color: #f97316;
        z-index: 30;
        transition: height 0.2s ease, opacity 0.2s ease;
        opacity: 0;
      }
      .bento-tab.active .active-pill {
        height: 16px;
        opacity: 1;
      }
    </style>
  `;

  // 4. Add Interaction Logic
  const tabs = container.querySelectorAll('.bento-tab');
  const header = container.querySelector('#bento-header');
  const desc = container.querySelector('#bento-desc');
  const content = container.querySelector('#bento-content');

  // Add the pill element to each tab dynamically
  tabs.forEach(tab => {
    const pill = document.createElement('div');
    pill.className = 'active-pill';
    tab.appendChild(pill);
  });

  const switchTab = (tabId) => {
    const tabData = TABS.find(t => t.id === tabId);
    if (!tabData) return;

    // Update active classes
    tabs.forEach(tab => {
      const isActive = tab.dataset.tab === tabId;
      tab.classList.toggle('active', isActive);
      
      const badge = tab.querySelector('span:not(.truncate)');
      if (badge) badge.classList.toggle('badge-active', isActive);
    });

    // Update Header
    header.textContent = tabData.header;
    desc.textContent = tabData.description;

    // Update Content with fade effect
    content.innerHTML = getContentHTML(tabId);
  };

  // Attach click listeners
  tabs.forEach(tab => {
    tab.addEventListener('click', () => switchTab(tab.dataset.tab));
  });

  // Initialize first tab
  switchTab(TABS[0].id);
}