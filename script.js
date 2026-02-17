// 1. 這是我們的數據庫 (Mock Data)
const coffeeShops = [
    {
        id: 1,
        name: "Mod Coffee",
        location: "Gloucester Road",
        rating: 4.8,
        wifi: true,
        image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=300&auto=format&fit=crop"
    },
    {
        id: 2,
        name: "Full Court Press",
        location: "Broad Street",
        rating: 4.9,
        wifi: false, // 假設這間不適合工作
        image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=300&auto=format&fit=crop"
    },
    {
        id: 3,
        name: "Society Café",
        location: "Narrow Quay",
        rating: 4.7,
        wifi: true,
        image: "https://images.unsplash.com/photo-1521017432531-fbd92d768814?q=80&w=300&auto=format&fit=crop"
    },
    {
        id: 4,
        name: "Small Street Espresso",
        location: "Small Street",
        rating: 4.6,
        wifi: true,
        image: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=300&auto=format&fit=crop"
    }
];

// 2. 捉住 HTML 裡面的容器
const shopContainer = document.getElementById("shop-list");

// 3. 定義一個 Function 去顯示資料
function renderShops(shops) {
    // 先清空容器 (防止重複)
    shopContainer.innerHTML = "";

    // Loop 每一個咖啡店
    shops.forEach(shop => {
        // 建立 HTML 卡片
        const shopCard = document.createElement("div");
        shopCard.classList.add("shop-card");

        // 判斷 WiFi 狀態
        const wifiStatus = shop.wifi ? "✅ WiFi" : "❌ No WiFi";

        // 填入內容
        shopCard.innerHTML = `
            <img src="${shop.image}" alt="${shop.name}">
            <div class="info">
                <h3>${shop.name}</h3>
                <p>📍 ${shop.location}</p>
                <p class="rating">⭐ ${shop.rating}</p>
                <p class="wifi">${wifiStatus}</p>
            </div>
        `;

        // 放將卡片塞入容器
        shopContainer.appendChild(shopCard);
    });
}

// 4. 一開網頁就執行
renderShops(coffeeShops);

// 1. 捉住那個 Search Bar
const searchInput = document.getElementById("search-input");

// 2. 監聽「輸入」事件 (每次打字都會觸發)
searchInput.addEventListener("input", (e) => {
    
    // A. 攞玩家打咗咩字 (轉做細楷，方便比較)
    const searchTerm = e.target.value.toLowerCase();

    // B. 過濾資料 (核心邏輯!) 🔥
    const filteredShops = coffeeShops.filter(shop => {
        // 檢查名字 OR 地點是否包含搜尋字眼
        return shop.name.toLowerCase().includes(searchTerm) || 
               shop.location.toLowerCase().includes(searchTerm);
    });

    // C. 重新 Render 畫面 (只顯示過濾後的結果)
    renderShops(filteredShops);
});

// 1. 捉住個 Checkbox
const wifiToggle = document.getElementById("wifi-toggle");

// 2. 監聽「剔選」事件
wifiToggle.addEventListener("change", () => {
    
    if (wifiToggle.checked) {
        // 如果剔咗，只留 wifi 為 true 的店
        const wifiShops = coffeeShops.filter(shop => shop.wifi === true);
        renderShops(wifiShops);
    } else {
        // 如果無剔，顯示全部
        renderShops(coffeeShops);
    }
});