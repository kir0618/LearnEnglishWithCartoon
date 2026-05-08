const FILTERS = [
  { id: "all", label: "全部" },
  { id: "2-4", label: "2～4 岁" },
  { id: "4-8", label: "4～8 岁" },
  { id: "6-10", label: "6～10 岁" },
  { id: "8-12", label: "8～12 岁" },
  { id: "12-plus", label: "12 岁以后" },
  { id: "teen-plus", label: "高中到大学" },
];

const ROUTE_SECTIONS = [
  {
    id: "2-4",
    title: "一、2～4 岁：先让英语变熟悉",
    description: "低龄阶段先熟悉声音、角色和简单重复句。",
    cartoons: [
      {
        id: "hey-duggee",
        name: "嗨！道奇",
        englishName: "Hey Duggee",
        age: "2～4 岁",
        // 封面直接引用 B 站页面元数据里的图片 URL，不在本项目里存储图片。
        cover: "https://i0.hdslb.com/bfs/bangumi/image/262d0f0d422dba9bcbeb5550cd070c2d18ff3f47.png",
        reason: "每集短，节奏温和，句子简单，重复多，适合低龄孩子磨耳朵。",
        order: ["第一季", "第二季", "第三季", "第四季", "第五季上", "第五季下"],
        links: [
          { label: "看第一季", url: "https://www.bilibili.com/bangumi/media/md20335468" },
          { label: "看第二季", url: "https://www.bilibili.com/bangumi/media/md20335673" },
          { label: "看第三季", url: "https://www.bilibili.com/bangumi/media/md20335849" },
          { label: "看第四季", url: "https://www.bilibili.com/bangumi/media/md21112073" },
          { label: "看第五季上", url: "https://www.bilibili.com/bangumi/media/md27415602" },
          { label: "看第五季下", url: "https://www.bilibili.com/bangumi/media/md333596507" },
        ],
        duration: "约 5 个月，每天 10 分钟。",
      },
      {
        id: "peppa-pig",
        name: "小猪佩奇",
        englishName: "Peppa Pig 英文版",
        age: "2～4 岁",
        cover: "https://i0.hdslb.com/bfs/bangumi/image/e392f45420e358b7c5ce05e72eeaf5f6d09e11d2.jpg",
        reason: "生活场景多，孩子容易靠画面猜意思，适合长期反复看。",
        order: ["第一季英文版", "第二季英文版", "第三季英文版", "第五季英文版", "第七季英文版", "第八季英文版", "第十季英文版", "第十一季英文版"],
        links: [
          { label: "看第一季", url: "https://www.bilibili.com/bangumi/media/md28233272" },
          { label: "看第二季", url: "https://www.bilibili.com/bangumi/media/md28233273" },
          { label: "看第三季", url: "https://www.bilibili.com/bangumi/media/md28233274" },
          { label: "看第五季", url: "https://www.bilibili.com/bangumi/media/md28233276" },
          { label: "看第七季", url: "https://www.bilibili.com/bangumi/media/md28233278" },
          { label: "看第八季", url: "https://www.bilibili.com/bangumi/media/md21238432" },
          { label: "看第十季", url: "https://www.bilibili.com/bangumi/media/md22491059" },
          { label: "看第十一季", url: "https://www.bilibili.com/bangumi/media/md27139349" },
        ],
        duration: "约 6 个多月，每天 10 分钟。",
      },
    ],
  },
  {
    id: "4-8",
    title: "二、4～8 岁：进入家庭故事和日常对话",
    description: "开始看更完整的家庭互动和日常表达。",
    cartoons: [
      {
        id: "bluey",
        name: "布鲁伊",
        englishName: "Bluey",
        age: "4～8 岁",
        cover: "https://i0.hdslb.com/bfs/bangumi/image/00c61f606e5b1d372f41614d9a161dfa82822e92.jpg",
        reason: "家庭互动真实，情绪表达丰富，比小猪佩奇更自然、更耐看。",
        order: ["第一季", "第二季", "第三季", "迷你剧第一季"],
        links: [
          { label: "看第一季", url: "https://www.bilibili.com/bangumi/media/md20222115" },
          { label: "看第二季", url: "https://www.bilibili.com/bangumi/media/md20222397" },
          { label: "看第三季", url: "https://www.bilibili.com/bangumi/media/md20222550" },
          { label: "看迷你剧第一季", url: "https://www.bilibili.com/bangumi/media/md27071037" },
        ],
        duration: "约 4 个月，每天 10 分钟。",
      },
    ],
  },
  {
    id: "6-10",
    title: "三、6～10 岁：故事、知识和冒险",
    description: "逐步加入知识、冒险、动作感更强的内容。",
    cartoons: [
      {
        id: "octonauts",
        name: "海底小纵队",
        englishName: "Octonauts 英文版",
        age: "6～10 岁",
        cover: "https://i0.hdslb.com/bfs/bangumi/image/54b5e45006cc551ac11784b57af0fc612cbb8181.jpg",
        reason: "海洋、动物、救援、探险主题多，开始进入知识型英语输入。",
        order: ["第九季英文版", "第十季英文版"],
        links: [
          { label: "看第九季", url: "https://www.bilibili.com/bangumi/media/md21827257" },
          { label: "看第十季", url: "https://www.bilibili.com/bangumi/media/md27015092" },
        ],
        duration: "约 2 个月，每天 10 分钟。",
      },
      {
        id: "pj-masks",
        name: "睡衣小英雄",
        englishName: "PJ Masks 英文版",
        age: "6～10 岁",
        cover: "https://i0.hdslb.com/bfs/bangumi/image/cd05ef79bcfde74c0005d60e7cb32741fd788108.png",
        reason: "适合喜欢英雄、冒险、变身、打怪的小孩，剧情更有动作感。",
        order: ["第五季英文版"],
        links: [
          { label: "看第五季", url: "https://www.bilibili.com/bangumi/media/md21782197" },
        ],
        duration: "约 2 个月，每天 10 分钟。",
      },
      {
        id: "alvin-chipmunks",
        name: "鼠来宝",
        englishName: "Alvin and the Chipmunks 英文版",
        age: "6～10 岁",
        cover: "https://i0.hdslb.com/bfs/bangumi/image/e2425e06a06781ce1fffb6f19e709ac4eda3f7ad.jpg",
        reason: "适合小学阶段，台词更快，音乐、搞笑和日常冲突更多。",
        order: ["第三季英文版"],
        links: [
          { label: "看第三季", url: "https://www.bilibili.com/bangumi/media/md28235076" },
        ],
        duration: "约 2 个月，每天 10 分钟。",
      },
    ],
  },
  {
    id: "8-12",
    title: "四、8～12 岁：完整剧情和世界观",
    description: "适合能跟住长线剧情的小朋友。",
    cartoons: [
      {
        id: "avatar-last-airbender",
        name: "降世神通：最后的气宗",
        englishName: "Avatar: The Last Airbender",
        age: "8～12 岁",
        cover: "https://i0.hdslb.com/bfs/bangumi/image/065a6a62fd69abd2712ab65bcad5a1869da74efb.png",
        reason: "剧情强，人物成长好，世界观完整，适合从儿童动画过渡到青少年剧情动画。",
        order: ["第一季", "第二季", "第三季"],
        links: [
          { label: "看第一季", url: "https://www.bilibili.com/bangumi/media/md28236908" },
          { label: "看第二季", url: "https://www.bilibili.com/bangumi/media/md28236909" },
          { label: "看第三季", url: "https://www.bilibili.com/bangumi/media/md28236910" },
        ],
        duration: "约 5 个月，每天 10 分钟。",
      },
      {
        id: "spongebob",
        name: "海绵宝宝",
        englishName: "SpongeBob SquarePants",
        age: "8～12 岁",
        cover: "https://i0.hdslb.com/bfs/bangumi/image/fa3b505694f6960e727a4660dde6dec38a9a7bf2.png",
        reason: "量大，搞笑，语气夸张，适合小学中高年级以后看。",
        order: ["第一季到第九季"],
        links: [
          { label: "看第一季到第九季", url: "https://www.bilibili.com/bangumi/media/md28236718" },
        ],
        duration: "约 6 个月，每天 10 分钟。",
        remark: "如果播放器可以选英文原声，就优先英文原声；如果只有中文，就作为娱乐补充。",
      },
    ],
  },
  {
    id: "9-13",
    title: "五、9～13 岁：轻松补充",
    description: "作为主线之外的轻松补充，不用赶进度。",
    filterAlias: "8-12",
    cartoons: [
      {
        id: "tom-and-jerry-show",
        name: "新猫和老鼠",
        englishName: "The Tom and Jerry Show",
        age: "9～13 岁",
        cover: "https://i0.hdslb.com/bfs/bangumi/image/f7dd7967c83562f596cabb7e14f1c3caee88b86a.jpg",
        reason: "轻松、搞笑、容易看，但对白相对少，适合当放松补充。",
        order: ["第一季", "第二季", "第四季"],
        links: [
          { label: "看第一季", url: "https://www.bilibili.com/bangumi/media/md28235512" },
          { label: "看第二季", url: "https://www.bilibili.com/bangumi/media/md28235513" },
          { label: "看第四季", url: "https://www.bilibili.com/bangumi/media/md28235515" },
        ],
        duration: "约 3 个月，每天 10 分钟。",
      },
    ],
  },
  {
    id: "10-15",
    title: "六、10～15 岁：更快节奏的青少年动画",
    description: "节奏和台词更快，适合小学高年级到初中。",
    filterAlias: "12-plus",
    cartoons: [
      {
        id: "powerpuff-girls",
        name: "飞天小女警",
        englishName: "The Powerpuff Girls",
        age: "10～15 岁",
        cover: "https://i0.hdslb.com/bfs/bangumi/image/2648f2da00e84764e8962174913d875a02095830.png",
        reason: "节奏更快，台词和笑点更多，适合小学高年级到初中。",
        order: ["第一季", "第四季", "第六季"],
        links: [
          { label: "看第一季", url: "https://www.bilibili.com/bangumi/media/md23934670" },
          { label: "看第四季", url: "https://www.bilibili.com/bangumi/media/md23934674" },
          { label: "看第六季", url: "https://www.bilibili.com/bangumi/media/md23934676" },
        ],
        duration: "约 5 个月，每天 10 分钟。",
      },
      {
        id: "tmnt",
        name: "忍者龟",
        englishName: "Teenage Mutant Ninja Turtles",
        age: "10～15 岁",
        cover: "https://i0.hdslb.com/bfs/bangumi/image/ea96522591002e47e47d37c7bb9a6b9be2de4cd5.png",
        reason: "动作、团队、冒险、英雄感更强，适合喜欢战斗剧情的小孩。",
        order: ["第一季", "第五季"],
        links: [
          { label: "看第一季", url: "https://www.bilibili.com/bangumi/media/md28338186" },
          { label: "看第五季", url: "https://www.bilibili.com/bangumi/media/md28338190" },
        ],
        duration: "约 3 个多月，每天 10 分钟。",
      },
    ],
  },
  {
    id: "12-plus",
    title: "七、12 岁以后：搜索备用资源",
    description: "如果 B 站有正版英文全集，可以加入路线；如果只有 UP 主搬运、缺集或引流，就不要放主线。",
    cartoons: [
      {
        id: "adventure-time",
        name: "探险活宝",
        englishName: "Adventure Time",
        age: "12 岁以后",
        cover: "",
        reason: "脑洞大，语速快，隐喻多，适合初中以后。",
        order: ["先搜索正版英文全集资源"],
        links: [
          { label: "B 站搜索", url: "https://search.bilibili.com/all?keyword=Adventure%20Time%20%E8%8B%B1%E6%96%87%E5%AD%97%E5%B9%95" },
        ],
        duration: "备用资源，不计入主线估算。",
      },
      {
        id: "gravity-falls",
        name: "怪诞小镇",
        englishName: "Gravity Falls",
        age: "12 岁以后",
        cover: "",
        reason: "悬疑、幽默、青少年口语多，适合初中以后。",
        order: ["先搜索正版英文全集资源"],
        links: [
          { label: "B 站搜索", url: "https://search.bilibili.com/all?keyword=Gravity%20Falls%20%E8%8B%B1%E6%96%87%E5%AD%97%E5%B9%95" },
        ],
        duration: "备用资源，不计入主线估算。",
      },
    ],
  },
  {
    id: "teen-plus",
    title: "八、高中到大学：可以加真人剧",
    description: "这些不作为儿童主线，只作为长大后的扩展。",
    cartoons: [
      {
        id: "live-action-extra",
        name: "真人剧扩展清单",
        englishName: "Live-action extras",
        age: "高中到大学",
        cover: "",
        reason: "年龄更大以后，可以把真人剧作为轻松补充，不放进儿童主线里。",
        order: ["小谢尔顿 Young Sheldon", "老友记 Friends", "摩登家庭 Modern Family", "生活大爆炸 The Big Bang Theory", "查莉成长日记 Good Luck Charlie", "风骚律师 Better Call Saul"],
        links: [],
        duration: "长大后按兴趣看，不需要估算进度。",
      },
    ],
  },
];

const STORAGE_KEY = "kidsEnglishCartoonWatched";
const state = {
  activeFilter: "all",
  expanded: new Set(),
  watched: new Set(readWatched()),
};

const routeSectionsEl = document.querySelector("#routeSections");
const filterButtonsEl = document.querySelector("#filterButtons");
const toastEl = document.querySelector("#toast");

function readWatched() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  } catch {
    return [];
  }
}

function saveWatched() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify([...state.watched]));
}

function sectionMatchesFilter(section) {
  if (state.activeFilter === "all") return true;
  return section.id === state.activeFilter || section.filterAlias === state.activeFilter;
}

function renderFilters() {
  filterButtonsEl.innerHTML = FILTERS.map((filter) => `
    <button
      type="button"
      class="filter-button${state.activeFilter === filter.id ? " is-active" : ""}"
      data-filter="${filter.id}"
      aria-pressed="${state.activeFilter === filter.id}"
    >${filter.label}</button>
  `).join("");
}

function renderSections() {
  routeSectionsEl.innerHTML = ROUTE_SECTIONS.map((section) => {
    const visible = sectionMatchesFilter(section);
    return `
      <section class="age-section" data-age="${section.id}" ${visible ? "" : "hidden"}>
        <div class="section-heading">
          <h2>${section.title}</h2>
          <p>${section.description}</p>
        </div>
        <div class="card-grid">
          ${section.cartoons.map((cartoon) => renderCard(cartoon)).join("")}
        </div>
      </section>
    `;
  }).join("");
}

function renderCard(cartoon) {
  const isExpanded = state.expanded.has(cartoon.id);
  const isWatched = state.watched.has(cartoon.id);
  const linksHtml = cartoon.links.length
    ? cartoon.links.map((link) => `
        <a class="link-button" href="${link.url}" target="_blank" rel="noopener noreferrer">${link.label}</a>
      `).join("")
    : "<p class=\"time-note\">这里先不放链接，长大后按兴趣自行搜索正版资源。</p>";

  const openButtonHtml = cartoon.links.length
    ? `<button type="button" class="button button--ghost" data-action="open" data-id="${cartoon.id}">打开 B 站</button>`
    : "";

  const coverHtml = cartoon.cover
    ? `<img src="${cartoon.cover}" alt="${cartoon.name} 封面">`
    : `<div class="cover__placeholder"><strong>${cartoon.name}</strong><span>${cartoon.englishName}</span></div>`;

  return `
    <article class="cartoon-card${isExpanded ? " is-expanded" : ""}${isWatched ? " is-watched" : ""}" data-card-id="${cartoon.id}">
      <span class="watched-badge">已看</span>
      <div class="card-layout">
        <div class="cover${cartoon.cover ? " cover--image" : ""}">${coverHtml}</div>
        <div class="card-body">
          <div class="card-title-row">
            <h3>${cartoon.name}</h3>
            <span class="english-name">${cartoon.englishName}</span>
          </div>
          <div class="meta-row">
            <span class="pill">适合 ${cartoon.age}</span>
            <span class="pill">${cartoon.duration}</span>
          </div>
          <p class="reason">${cartoon.reason}</p>
          <div class="card-actions">
            <button type="button" class="button button--secondary" data-action="toggle" data-id="${cartoon.id}">${isExpanded ? "收起详情" : "展开详情"}</button>
            ${openButtonHtml}
            <button type="button" class="button button--ghost" data-action="watched" data-id="${cartoon.id}">${isWatched ? "取消已看" : "标记已看"}</button>
          </div>
          <div class="details">
            <div class="detail-block">
              <h4>观看顺序</h4>
              <ol>${cartoon.order.map((item) => `<li>${item}</li>`).join("")}</ol>
            </div>
            <div class="detail-block">
              <h4>B 站链接</h4>
              <div class="link-list">${linksHtml}</div>
            </div>
            <div class="detail-block">
              <h4>预计刷完时间</h4>
              <p class="time-note">${cartoon.duration}</p>
            </div>
            ${cartoon.remark ? `<div class="detail-block"><h4>备注</h4><p class="remark">${cartoon.remark}</p></div>` : ""}
          </div>
        </div>
      </div>
    </article>
  `;
}

function findCartoon(id) {
  return ROUTE_SECTIONS.flatMap((section) => section.cartoons).find((cartoon) => cartoon.id === id);
}

function getCartoonText(cartoon) {
  const links = cartoon.links.length
    ? cartoon.links.map((link) => `${link.label}：${link.url}`).join("\n")
    : "暂无固定链接，后续按兴趣搜索正版资源。";

  return `${cartoon.name} ${cartoon.englishName}
适合年龄：${cartoon.age}
推荐理由：${cartoon.reason}
观看顺序：${cartoon.order.join(" → ")}
链接：
${links}
预计刷完时间：${cartoon.duration}${cartoon.remark ? `\n备注：${cartoon.remark}` : ""}`;
}

function getAllRouteText() {
  return ROUTE_SECTIONS.map((section) => {
    const cartoons = section.cartoons.map(getCartoonText).join("\n\n");
    return `${section.title}\n${cartoons}`;
  }).join("\n\n");
}

async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }

  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.left = "-9999px";
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand("copy");
  textarea.remove();
}

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add("is-visible");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => {
    toastEl.classList.remove("is-visible");
  }, 1800);
}

function rerender() {
  renderFilters();
  renderSections();
}

filterButtonsEl.addEventListener("click", (event) => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;
  state.activeFilter = button.dataset.filter;
  rerender();
});

routeSectionsEl.addEventListener("click", async (event) => {
  const button = event.target.closest("[data-action]");
  if (!button) return;

  const id = button.dataset.id;
  const action = button.dataset.action;

  if (action === "toggle") {
    if (state.expanded.has(id)) {
      state.expanded.delete(id);
    } else {
      state.expanded.add(id);
    }
    renderSections();
    return;
  }

  if (action === "watched") {
    if (state.watched.has(id)) {
      state.watched.delete(id);
      showToast("已取消标记");
    } else {
      state.watched.add(id);
      showToast("已标记为看过");
    }
    saveWatched();
    renderSections();
    return;
  }

  if (action === "open") {
    const cartoon = findCartoon(id);
    if (!cartoon || !cartoon.links.length) return;
    window.open(cartoon.links[0].url, "_blank", "noopener,noreferrer");
  }
});

document.querySelector("#expandAllButton").addEventListener("click", () => {
  ROUTE_SECTIONS.forEach((section) => {
    if (sectionMatchesFilter(section)) {
      section.cartoons.forEach((cartoon) => state.expanded.add(cartoon.id));
    }
  });
  renderSections();
});

document.querySelector("#collapseAllButton").addEventListener("click", () => {
  state.expanded.clear();
  renderSections();
});

document.querySelector("#copyAllButton").addEventListener("click", async () => {
  try {
    await copyText(getAllRouteText());
    showToast("全部路线已复制");
  } catch {
    showToast("复制失败，可以手动选择页面内容复制");
  }
});

rerender();
