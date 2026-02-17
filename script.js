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