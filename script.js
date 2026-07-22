const storeTranslations = {
    en: {
        shopPageTitle: "Tech Store - Shop Catalog",
        contactPageTitle: "Tech Store - Contact Us",
        navHome: "Home",
        navShop: "Shop",
        navContact: "Contact",
        navAdmin: "Admin",
        electronicsHeading: "Electronics & Audio",
        computersHeading: "Computers, Gaming & Lifestyle",
        heroTitle: "Give the Gift of Choice",
        heroDesc: "Upgrade your life, one premium gadget at a time. Discover high-end audio, smartphones, and accessories curated for you.",
        shopCatalogBtn: "Shop Catalog",
        specialProductsTitle: "Special Products",
        specialProductsDesc: "Limited drops | Premium Quality",
        contactInfoTitle: "Get in Touch",
        contactInfoDesc: "Have questions about the iPhone 17 Pro Max or delivery details? Reach out to our store support crew directly.",
        contactAddress: "Bole, Addis Ababa, Ethiopia",
        contactHours: "Mon - Sat: 9:00 AM - 7:00 PM",
        contactFormTitle: "Send a Message",
        labelYourName: "Your Name",
        labelEmailAddress: "Email Address",
        labelMessage: "Message",
        btnSendMessage: "Send Message",
        adminAddTitle: "Add New Product",
        adminInventoryTitle: "Current Active Inventory Catalog",
        labelLabelEn: "Product Name (English)",
        labelLabelAm: "Product Name (አማርኛ)",
        labelPrice: "Numerical Price (ETB)",
        labelImage: "Image Filename",
        btnPublish: "Publish to Catalog",
        thImage: "Image",
        thName: "Name (EN / AM)",
        thPrice: "Price",
        thActions: "Actions"
    },
    am: {
        shopPageTitle: "ቴክ ስቶር - የምርት ካታሎግ",
        contactPageTitle: "ቴክ ስቶር - ያግኙን",
        navHome: "መነሻ",
        navShop: "ሱቅ",
        navContact: "ያግኙን",
        navAdmin: "አስተዳዳሪ",
        electronicsHeading: "ኤሌክትሮኒክስ እና ኦዲዮ",
        computersHeading: "ኮምፒውተሮች, ጌሚንግ እና ላይፍስታይል",
        heroTitle: "የምርጫ ስጦታ ይስጡ",
        heroDesc: "በየጊዜው በፕሪሚየም እቃዎች ህይወትዎን ያሻሽሉ። ለእርስዎ የተመረጡ ከፍተኛ የድምፅ ማጉያዎችን፣ ስማርት ስልኮችን እና መለዋወጫዎችን ያግኙ።",
        shopCatalogBtn: "ካታሎግ ይግቡ",
        specialProductsTitle: "ልዩ ምርቶች",
        specialProductsDesc: "ውስን ምርቶች | እጅግ በጣም ጥራት ያላቸው",
        contactInfoTitle: "የእውቂያ መረጃ",
        contactInfoDesc: "ስለ iPhone 17 Pro Max ወይም ስለ ማድረሻ ዝርዝሮች ጥያቄዎች አሉዎት? የመደብራችንን የደንበኞች አገልግሎት በቀጥታ ያግኙ።",
        contactAddress: "ቦሌ፣ አዲስ አበባ፣ ኢትዮጵያ",
        contactHours: "ከሰኞ - ቅዳሜ: ከጠዋቱ 3:00 ሰዓት - ከምሽቱ 1:00 ሰዓት",
        contactFormTitle: "መልዕክት ይላኩ",
        labelYourName: "የእርስዎ ስም",
        labelEmailAddress: "የኢሜል አድራሻ",
        labelMessage: "መልዕክት",
        btnSendMessage: "መልዕክት ላክ",
        adminAddTitle: "አዲስ ምርት ያክሉ",
        adminInventoryTitle: "በአሁኑ ጊዜ የሚገኙ ንቁ ምርቶች ካታሎግ",
        labelLabelEn: "የምርት ስም (እንግሊዘኛ)",
        labelLabelAm: "የምርት ስም (አማርኛ)",
        labelPrice: "ቁጥራዊ ዋጋ (ETB)",
        labelImage: "የምስል ፋይል ስም",
        btnPublish: "ካታሎግ ላይ ያውጡ",
        thImage: "ምስል",
        thName: "ስም (EN / AM)",
        thPrice: "ዋጋ",
        thActions: "ድርጊቶች"
    }
};

function applyLanguageUI(lang) {
    const elementsToTranslate = document.querySelectorAll("[data-key]");
    elementsToTranslate.forEach(element => {
        const key = element.getAttribute("data-key");
        if (storeTranslations[lang] && storeTranslations[lang][key]) {
            const iconElement = element.querySelector("i");
            if (iconElement) {
                const textSpan = element.querySelector("span[data-key]");
                if (textSpan) {
                    textSpan.textContent = storeTranslations[lang][key];
                } else {
                    element.innerHTML = `${storeTranslations[lang][key]} <i class="${iconElement.className}"></i>`;
                }
            } else {
                element.textContent = storeTranslations[lang][key];
            }
        }
    });

    const inputsWithPlaceholders = document.querySelectorAll("[data-placeholder-key]");
    inputsWithPlaceholders.forEach(input => {
        const key = input.getAttribute("data-placeholder-key");
        if (lang === "am") {
            if (key === "placeholderName") input.placeholder = "ዮሐንስ በየነ";
            if (key === "placeholderEmail") input.placeholder = "john@example.com";
            if (key === "placeholderMessage") input.placeholder = "መልዕክትዎን እዚህ ይጻፉ...";
        } else {
            if (key === "placeholderName") input.placeholder = "John Doe";
            if (key === "placeholderEmail") input.placeholder = "john@example.com";
            if (key === "placeholderMessage") input.placeholder = "Write your message here...";
        }
    });

    localStorage.setItem("selectedLanguageSetting", lang);
    const langDropdown = document.getElementById("language-selector");
    if (langDropdown) langDropdown.value = lang;
}

function changeLanguage(lang) {
    applyLanguageUI(lang);
    if (document.getElementById("admin-inventory-tbody")) {
        renderAdminInventory();
    }
}

function updateCartBadgeDisplay() {
    let cart = JSON.parse(localStorage.getItem("globalUserShoppingCart")) || [];
    let totalItemsCount = cart.reduce((total, product) => total + product.quantity, 0);
    const cartDisplayElement = document.getElementById("cart-display");
    if (cartDisplayElement) {
        cartDisplayElement.innerHTML = `<i class="fas fa-shopping-cart"></i> ${totalItemsCount}`;
    }
}

function addToCart(name, price, image) {
    let cart = JSON.parse(localStorage.getItem("globalUserShoppingCart")) || [];
    let existingItem = cart.find(product => product.name === name);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            name: name,
            price: parseFloat(price),
            image: image,
            quantity: 1
        });
    }
    localStorage.setItem("globalUserShoppingCart", JSON.stringify(cart));
    updateCartBadgeDisplay();
}

function handleAdminProductSubmit(event) {
    event.preventDefault();
    const nameEn = document.getElementById("admin-p-name-en").value;
    const nameAm = document.getElementById("admin-p-name-am").value;
    const price = document.getElementById("admin-p-price").value;
    const image = document.getElementById("admin-p-image").value;

    let products = JSON.parse(localStorage.getItem("customStoreCatalogItems")) || [];
    products.push({ nameEn, nameAm, price: parseFloat(price), image });
    localStorage.setItem("customStoreCatalogItems", JSON.stringify(products));

    document.getElementById("admin-product-form").reset();
    renderAdminInventory();
}

function renderAdminInventory() {
    const tbody = document.getElementById("admin-inventory-tbody");
    if (!tbody) return;

    let products = JSON.parse(localStorage.getItem("customStoreCatalogItems")) || [];
    let html = "";

    products.forEach((product, index) => {
        html += `
            <tr>
                <td><img src="${product.image}" class="table-img" onerror="this.src='logo.jpg'"></td>
                <td>
                    <div class="product-en-name">${product.nameEn}</div>
                    <div class="product-am-name">${product.nameAm}</div>
                </td>
                <td class="product-table-price">ETB ${product.price.toLocaleString(undefined, {minimumFractionDigits: 2})}</td>
                <td>
                    <button onclick="deleteAdminProduct(${index})" class="btn-delete"><i class="fas fa-trash-alt"></i></button>
                </td>
            </tr>
        `;
    });

    tbody.innerHTML = html;
}

function deleteAdminProduct(index) {
    let products = JSON.parse(localStorage.getItem("customStoreCatalogItems")) || [];
    products.splice(index, 1);
    localStorage.setItem("customStoreCatalogItems", JSON.stringify(products));
    renderAdminInventory();
}

function filterProducts() {
    const searchInput = document.getElementById('product-search').value.toLowerCase();
    const catalogGroups = document.querySelectorAll('.catalog-group');

    catalogGroups.forEach(group => {
        const productCards = group.querySelectorAll('.product-item');
        let hasVisibleProducts = false;

        productCards.forEach(card => {
            const productName = card.querySelector('h3').textContent.toLowerCase();
            if (productName.includes(searchInput)) {
                card.style.display = ""; 
                hasVisibleProducts = true;
            } else {
                card.style.display = "none"; 
            }
        });

        const heading = group.querySelector('.row-heading');
        if (heading) {
            if (hasVisibleProducts || searchInput === "") {
                group.style.display = "";
                heading.style.display = "";
            } else {
                group.style.display = "none";
                heading.style.display = "none";
            }
        }
    });
}

document.addEventListener("DOMContentLoaded", () => {
    updateCartBadgeDisplay();
    const savedLanguageChoice = localStorage.getItem("selectedLanguageSetting") || "en";
    applyLanguageUI(savedLanguageChoice);
});