// --- 1. 這是我們的數據庫 (Mock Data - 包含經緯度) ---
// 注意：這裡只定義一次，而且變數名無空格
const coffeeShops = [
    {
        id: 1,
        name: "Mod Coffee",
        location: "Gloucester Road",
        rating: 4.8,
        wifi: true,
        lat: 51.475, 
        lng: -2.597,
        image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=300&auto=format&fit=crop"
    },
    {
        id: 2,
        name: "Full Court Press",
        location: "Broad Street",
        rating: 4.9,
        wifi: false, 
        lat: 51.455, 
        lng: -2.596, 
        image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=300&auto=format&fit=crop"
    },
    {
        id: 3,
        name: "Society Café",
        location: "Narrow Quay",
        rating: 4.7,
        wifi: true,
        lat: 51.450, 
        lng: -2.597, 
        image: "https://images.unsplash.com/photo-1521017432531-fbd92d768814?q=80&w=300&auto=format&fit=crop"
    },
    {
        id: 4,
        name: "Small Street Espresso",
        location: "Small Street",
        rating: 4.6,
        wifi: true,
        lat: 51.454, 
        lng: -2.595, 
        image: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=300&auto=format&fit=crop"
    }
];

// --- 2. 顯示列表功能 (Render Logic) ---
const shopContainer = document.getElementById("shop-list");

function renderShops(shops) {
    shopContainer.innerHTML = ""; // 清空容器

    shops.forEach(shop => {
        const shopCard = document.createElement("div");
        shopCard.classList.add("shop-card");

        const wifiStatus = shop.wifi ? "✅ WiFi" : "❌ No WiFi";

        shopCard.innerHTML = `
            <img src="${shop.image}" alt="${shop.name}">
            <div class="info">
                <h3>${shop.name}</h3>
                <p>📍 ${shop.location}</p>
                <p class="rating">⭐ ${shop.rating}</p>
                <p class="wifi">${wifiStatus}</p>
            </div>
        `;
        shopContainer.appendChild(shopCard);
    });
}

// 一開網頁就執行顯示
renderShops(coffeeShops);


// --- 3. 搜尋與過濾功能 (Interactive Logic) ---
const searchInput = document.getElementById("search-input");
const wifiToggle = document.getElementById("wifi-toggle");

// 搜尋監聽
searchInput.addEventListener("input", (e) => {
    const searchTerm = e.target.value.toLowerCase();
    const filteredShops = coffeeShops.filter(shop => {
        return shop.name.toLowerCase().includes(searchTerm) || 
               shop.location.toLowerCase().includes(searchTerm);
    });
    renderShops(filteredShops);
});

// WiFi 剔選監聽 (如果有這個掣的話)
if(wifiToggle) {
    wifiToggle.addEventListener("change", () => {
        if (wifiToggle.checked) {
            const wifiShops = coffeeShops.filter(shop => shop.wifi === true);
            renderShops(wifiShops);
        } else {
            renderShops(coffeeShops);
        }
    });
}


// --- 4. 地圖整合 (Map Integration) ---
// 確保 HTML 裡面有 <div id="map"></div> 且 CSS 有設定高度

// A. 初始化地圖
const map = L.map('map').setView([51.4545, -2.5879], 13);

// B. 加入圖層
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '© OpenStreetMap'
}).addTo(map);

// C. 插旗 (Markers)
coffeeShops.forEach(shop => {
    if (shop.lat && shop.lng) { // 防呆：確保有坐標先插旗
        const marker = L.marker([shop.lat, shop.lng]).addTo(map);
        marker.bindPopup(`<b>${shop.name}</b><br>Rating: ${shop.rating} ⭐`);
    }
});