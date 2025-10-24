// Shopping Cart Application
class ShoppingCart {
    constructor() {
        this.cart = [];
        this.wishlist = [];
        this.products = this.initializeProducts();
        this.currentFilter = 'all';
        this.currentSection = 'home';
        
        this.initializeEventListeners();
        this.renderProducts();
        this.updateCartCount();
        this.updateWishlistCount();
        
        // Debug: Log total products and dress count
        console.log('Total products loaded:', this.products.length);
        console.log('Dress products:', this.products.filter(p => p.category === 'dresses').length);
        console.log('Women products:', this.products.filter(p => p.gender === 'women').length);
    }

    // Initialize sample products
    initializeProducts() {
        return [
            // Trending Products
            { id: 1, name: "Classic White Dress Shirt", price: 49.99, category: "shirts", gender: "men", trending: true, image: "images/white shirt.jpeg", badge: "Trending" },
            { id: 2, name: "Elegant Black Evening Dress", price: 89.99, category: "dresses", gender: "women", trending: true, image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=400&fit=crop", badge: "Hot" },
            { id: 3, name: "Premium Sneaker Collection", price: 129.99, category: "shoes", gender: "unisex", trending: true, image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=400&fit=crop", badge: "New" },
            { id: 4, name: "Designer Leather Handbag", price: 199.99, category: "accessories", gender: "women", trending: true, image: "https://tse3.mm.bing.net/th/id/OIP.73ClGYHGReevkne1_hVF7AAAAA?pid=Api&P=0&h=180", badge: "Limited" },
            { id: 5, name: "Vintage Denim Jacket", price: 79.99, category: "shirts", gender: "unisex", trending: true, image: "https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=400&h=400&fit=crop", badge: "Popular" },
            
            // Men's Products - Shirts
            { id: 6, name: "Casual Cotton T-Shirt", price: 24.99, category: "shirts", gender: "men", trending: false, image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop&crop=center" },
            { id: 7, name: "Business Dress Shirt", price: 59.99, category: "shirts", gender: "men", trending: false, image: "https://tse2.mm.bing.net/th/id/OIP._92TC4z5EWKTwEdjtsgaZwHaHa?pid=Api&P=0&h=180" },
            { id: 8, name: "Polo Shirt", price: 39.99, category: "shirts", gender: "men", trending: false, image: "https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=400&h=400&fit=crop&crop=center" },
            { id: 9, name: "Hoodie", price: 54.99, category: "shirts", gender: "men", trending: false, image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&h=400&fit=crop&crop=center" },
            { id: 10, name: "Leather Jacket", price: 149.99, category: "shirts", gender: "men", trending: false, image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=400&fit=crop&crop=center" },
            { id: 11, name: "Flannel Shirt", price: 44.99, category: "shirts", gender: "men", trending: false, image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=center" },
            { id: 12, name: "Tank Top", price: 19.99, category: "shirts", gender: "men", trending: false, image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop&crop=center" },
            
            // Men's Products - Pants
            { id: 13, name: "Classic Denim Jeans", price: 79.99, category: "pants", gender: "men", trending: false, image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=400&fit=crop" },
            { id: 14, name: "Chino Pants", price: 59.99, category: "pants", gender: "men", trending: false, image: "https://tse4.mm.bing.net/th/id/OIP.89ordLrVSTPd9Gz3RXfYBgHaJ4?pid=Api&P=0&h=180" },
            { id: 15, name: "Cargo Pants", price: 64.99, category: "pants", gender: "men", trending: false, image: "https://www.sainly.com/cdn/shop/products/sainly-apparel-accessories-26-men-pants-office-grey-casual-straight-suit-pants-men-s-formal-pants-men-s-dress-party-club-dress-pants-men-office-grey-casual-men-formal-pants-men-party_1024x1024.png?v=1663244657" },
            { id: 16, name: "Dress Pants", price: 89.99, category: "pants", gender: "men", trending: false, image: "https://tse2.mm.bing.net/th/id/OIP.NsAl_YDFIYbRmTMox4KukAAAAA?pid=Api&P=0&h=180" },
            { id: 17, name: "Jogger Pants", price: 49.99, category: "pants", gender: "men", trending: false, image: "https://www.bigw.com.au/medias/sys_master/images/images/h2d/h1d/44567549083678.jpg" },
            { id: 18, name: "Shorts", price: 34.99, category: "pants", gender: "men", trending: false, image: "https://i.pinimg.com/originals/f0/0d/4f/f00d4fa6d8f575139ed0d23253f9e879.jpg" },
            { id: 71, name: "Slim Fit Jeans", price: 84.99, category: "pants", gender: "men", trending: false, image: "https://tse3.mm.bing.net/th/id/OIP.VhZ0W4rHq2g2ID7QpiOWLQHaJQ?pid=Api&P=0&h=180" },
            { id: 72, name: "Relaxed Fit Jeans", price: 79.99, category: "pants", gender: "men", trending: false, image: "https://tse1.mm.bing.net/th/id/OIP.DgitNIKbkjAtHOdDna7zmwHaKs?pid=Api&P=0&h=180" },
            { id: 73, name: "Khaki Pants", price: 69.99, category: "pants", gender: "men", trending: false, image: "https://tse4.mm.bing.net/th/id/OIP.4JqZeT1_sw5vPA0TKs77rwHaHa?pid=Api&P=0&h=180" },
            { id: 74, name: "Track Pants", price: 54.99, category: "pants", gender: "men", trending: false, image: "https://tse3.mm.bing.net/th/id/OIP.O8GNN8NR-Np1YqWg_t5QLAHaJ3?pid=Api&P=0&h=180" },
            { id: 75, name: "Corduroy Pants", price: 74.99, category: "pants", gender: "men", trending: false, image: "https://tse3.mm.bing.net/th/id/OIP.0vZV7eUC71uglKVx9S7orAHaHa?pid=Api&P=0&h=180" },
            { id: 76, name: "Cargo Shorts", price: 39.99, category: "pants", gender: "men", trending: false, image: "https://tse3.mm.bing.net/th/id/OIP.3KfOjbcP6NpHGI318kbM9gHaJS?pid=Api&P=0&h=180" },
            { id: 77, name: "Swim Trunks", price: 29.99, category: "pants", gender: "men", trending: false, image: "https://tse4.mm.bing.net/th/id/OIP.qJ4ABoex5euD1Q9YjRoR6QHaJe?pid=Api&P=0&h=180" },
            { id: 78, name: "Trouser Pants", price: 94.99, category: "pants", gender: "men", trending: false, image: "https://tse2.mm.bing.net/th/id/OIP.nHBgOxkSiWla8y7EqsR2XAHaJ3?pid=Api&P=0&h=180" },
            
            // Men's Products - Shoes
            { id: 19, name: "Running Shoes", price: 99.99, category: "shoes", gender: "men", trending: false, image: "https://tse2.mm.bing.net/th/id/OIP.aHjvcverJ1wIcwndj5zL-wHaHa?pid=Api&P=0&h=180" },
            { id: 20, name: "Dress Shoes", price: 119.99, category: "shoes", gender: "men", trending: false, image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=400&fit=crop" },
            { id: 21, name: "Casual Sneakers", price: 79.99, category: "shoes", gender: "men", trending: false, image: "https://tse3.mm.bing.net/th/id/OIP.8B1lZAMriKkcpT8UCkwZBAHaHa?pid=Api&P=0&h=180" },
            { id: 22, name: "Boots", price: 139.99, category: "shoes", gender: "men", trending: false, image: "https://tse2.mm.bing.net/th/id/OIP.7ihdMCj1_59nAwDCGF5OYQHaHH?pid=Api&P=0&h=180" },
            { id: 23, name: "Sandals", price: 49.99, category: "shoes", gender: "men", trending: false, image: "https://tse4.mm.bing.net/th/id/OIP.-N72F6-BF8cl65ir_ZCyGQHaHa?pid=Api&P=0&h=180" },
            { id: 79, name: "Loafers", price: 109.99, category: "shoes", gender: "men", trending: false, image: "https://tse4.mm.bing.net/th/id/OIP.FnqM6msUpG25cMCb_uiIxAHaE8?pid=Api&P=0&h=180" },
            { id: 80, name: "Oxford Shoes", price: 129.99, category: "shoes", gender: "men", trending: false, image: "https://tse1.mm.bing.net/th/id/OIP.oJ8-NkXN9bPSpbZu1tY3pAHaGd?pid=Api&P=0&h=180" },
            { id: 81, name: "Canvas Sneakers", price: 69.99, category: "shoes", gender: "men", trending: false, image: "https://i.pinimg.com/736x/1a/db/65/1adb65382061eca5da0a94e8a50a0290.jpg" },
            { id: 82, name: "Hiking Boots", price: 159.99, category: "shoes", gender: "men", trending: false, image: "https://tse3.mm.bing.net/th/id/OIP.hcB8ZBBEULyoefzyb5JRSgHaHa?pid=Api&P=0&h=180" },
            { id: 83, name: "Flip Flops", price: 24.99, category: "shoes", gender: "men", trending: false, image: "https://tse2.mm.bing.net/th/id/OIP.UKBnHkoGa54pu7Rj9gn0sgHaHa?pid=Api&P=0&h=180" },
            { id: 84, name: "Chelsea Boots", price: 149.99, category: "shoes", gender: "men", trending: false, image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=400&fit=crop" },
            { id: 85, name: "Basketball Shoes", price: 119.99, category: "shoes", gender: "men", trending: false, image: "https://tse1.mm.bing.net/th/id/OIP.mpWV2bHOWRTwO8TFjqwjpwHaDj?pid=Api&P=0&h=180" },
            
            // Men's Products - Accessories
            { id: 24, name: "Leather Wristwatch", price: 199.99, category: "accessories", gender: "men", trending: false, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop" },
            { id: 25, name: "Leather Belt", price: 39.99, category: "accessories", gender: "men", trending: false, image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop" },
            { id: 26, name: "Sunglasses", price: 89.99, category: "accessories", gender: "men", trending: false, image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400&h=400&fit=crop" },
            { id: 27, name: "Backpack", price: 69.99, category: "accessories", gender: "men", trending: false, image: "https://tse4.mm.bing.net/th/id/OIP.UhGODHZ6P7RcNwBqhkgGTAHaHa?pid=Api&P=0&h=180" },
            { id: 28, name: "Wallet", price: 29.99, category: "accessories", gender: "men", trending: false, image: "https://tse2.mm.bing.net/th/id/OIP.JYbYem9_gimvPFrD3RHzSQHaGS?pid=Api&P=0&h=180" },
            
            // Women's Products - Dresses
            { id: 29, name: "Summer Maxi Dress", price: 69.99, category: "dresses", gender: "women", trending: false, image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=400&fit=crop" },
            { id: 30, name: "Cocktail Dress", price: 89.99, category: "dresses", gender: "women", trending: false, image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400&h=400&fit=crop" },
            { id: 31, name: "Floral Sundress", price: 54.99, category: "dresses", gender: "women", trending: false, image: "https://tse4.mm.bing.net/th/id/OIP.oiQBbGhwQbYzENo5Bf125gHaHa?pid=Api&P=0&h=180" },
            { id: 32, name: "Little Black Dress", price: 79.99, category: "dresses", gender: "women", trending: false, image: "https://tse1.mm.bing.net/th/id/OIP.uddinpnumVgrwDprM37-JQHaMG?pid=Api&P=0&h=180" },
            { id: 33, name: "Wrap Dress", price: 64.99, category: "dresses", gender: "women", trending: false, image: "https://images.unsplash.com/photo-1612336307429-8a898d10e223?w=400&h=400&fit=crop" },
            { id: 34, name: "Midi Dress", price: 59.99, category: "dresses", gender: "women", trending: false, image: "https://images.unsplash.com/photo-1591369822096-ffd140ec948f?w=400&h=400&fit=crop" },
            { id: 35, name: "Bodycon Dress", price: 49.99, category: "dresses", gender: "women", trending: false, image: "https://images.unsplash.com/photo-1596783074918-c84cb06531ca?w=400&h=400&fit=crop" },
            { id: 36, name: "A-Line Dress", price: 74.99, category: "dresses", gender: "women", trending: false, image: "https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?w=400&h=400&fit=crop" },
            { id: 61, name: "Evening Gown", price: 149.99, category: "dresses", gender: "women", trending: false, image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=400&h=400&fit=crop" },
            { id: 62, name: "Casual Day Dress", price: 44.99, category: "dresses", gender: "women", trending: false, image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400&h=400&fit=crop" },
            { id: 63, name: "Office Dress", price: 84.99, category: "dresses", gender: "women", trending: false, image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=400&h=400&fit=crop" },
            { id: 64, name: "Party Dress", price: 99.99, category: "dresses", gender: "women", trending: false, image: "https://images.unsplash.com/photo-1550639525-c97d455acf70?w=400&h=400&fit=crop" },
            { id: 65, name: "Beach Dress", price: 39.99, category: "dresses", gender: "women", trending: false, image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&h=400&fit=crop" },
            { id: 66, name: "Vintage Style Dress", price: 89.99, category: "dresses", gender: "women", trending: false, image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=400&h=400&fit=crop" },
            { id: 67, name: "Shift Dress", price: 54.99, category: "dresses", gender: "women", trending: false, image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=400&h=400&fit=crop" },
            { id: 68, name: "Pleated Dress", price: 69.99, category: "dresses", gender: "women", trending: false, image: "https://tse4.mm.bing.net/th/id/OIP.mcfnKz3BkeBNv63vDA71IAHaLH?pid=Api&P=0&h=180" },
            { id: 69, name: "Off-Shoulder Dress", price: 79.99, category: "dresses", gender: "women", trending: false, image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=400&h=400&fit=crop" },
            { id: 70, name: "Lace Dress", price: 119.99, category: "dresses", gender: "women", trending: false, image: "https://images.unsplash.com/photo-1564557287817-3785e38ec1f5?w=400&h=400&fit=crop" },
            { id: 94, name: "Chiffon Dress", price: 89.99, category: "dresses", gender: "women", trending: false, image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400&h=400&fit=crop" },
            { id: 95, name: "Satin Dress", price: 109.99, category: "dresses", gender: "women", trending: false, image: "https://images.unsplash.com/photo-1612336307429-8a898d10e223?w=400&h=400&fit=crop" },
            { id: 96, name: "Velvet Dress", price: 129.99, category: "dresses", gender: "women", trending: false, image: "https://images.unsplash.com/photo-1591369822096-ffd140ec948f?w=400&h=400&fit=crop" },
            { id: 97, name: "Denim Dress", price: 69.99, category: "dresses", gender: "women", trending: false, image: "https://images.unsplash.com/photo-1596783074918-c84cb06531ca?w=400&h=400&fit=crop" },
            { id: 98, name: "Knit Dress", price: 79.99, category: "dresses", gender: "women", trending: false, image: "https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?w=400&h=400&fit=crop" },
            { id: 99, name: "Sheath Dress", price: 94.99, category: "dresses", gender: "women", trending: false, image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=400&h=400&fit=crop" },
            { id: 100, name: "Tunic Dress", price: 59.99, category: "dresses", gender: "women", trending: false, image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400&h=400&fit=crop" },
            { id: 101, name: "Wrap-Around Dress", price: 84.99, category: "dresses", gender: "women", trending: false, image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=400&h=400&fit=crop" },
            { id: 102, name: "Halter Dress", price: 74.99, category: "dresses", gender: "women", trending: false, image: "https://images.unsplash.com/photo-1550639525-c97d455acf70?w=400&h=400&fit=crop" },
            { id: 103, name: "Strapless Dress", price: 99.99, category: "dresses", gender: "women", trending: false, image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&h=400&fit=crop" },
            { id: 104, name: "Long Sleeve Dress", price: 89.99, category: "dresses", gender: "women", trending: false, image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=400&h=400&fit=crop" },
            { id: 105, name: "Short Sleeve Dress", price: 64.99, category: "dresses", gender: "women", trending: false, image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=400&h=400&fit=crop" },
            { id: 106, name: "Sleeveless Dress", price: 69.99, category: "dresses", gender: "women", trending: false, image: "https://tse4.mm.bing.net/th/id/OIP.NWHQxkLLg1TvpCQjVdewxQHaLH?pid=Api&P=0&h=180" },
            { id: 107, name: "Summer Dress", price: 49.99, category: "dresses", gender: "women", trending: false, image: "https://images.unsplash.com/photo-1564557287817-3785e38ec1f5?w=400&h=400&fit=crop" },
            { id: 108, name: "Formal Dress", price: 139.99, category: "dresses", gender: "women", trending: false, image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400&h=400&fit=crop" },
            { id: 109, name: "Casual Dress", price: 54.99, category: "dresses", gender: "women", trending: false, image: "https://images.unsplash.com/photo-1612336307429-8a898d10e223?w=400&h=400&fit=crop" },
            { id: 110, name: "Elegant Dress", price: 119.99, category: "dresses", gender: "women", trending: false, image: "https://images.unsplash.com/photo-1591369822096-ffd140ec948f?w=400&h=400&fit=crop" },
            
            // Women's Products - Tops
            { id: 37, name: "Silk Blouse", price: 44.99, category: "tops", gender: "women", trending: false, image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400&h=400&fit=crop" },
            { id: 38, name: "Crop Top", price: 24.99, category: "tops", gender: "women", trending: false, image: "https://tse2.mm.bing.net/th/id/OIP.JxKcsC3_nFdNBOFyYIVgYAHaJ3?pid=Api&P=0&h=180" },
            { id: 39, name: "Tank Top", price: 19.99, category: "tops", gender: "women", trending: false, image: "https://i5.walmartimages.com/asr/9928cef0-8f94-4924-b65e-38ec0f3ffa8c.f97631cd0bcba1c39cdc3115f75dfd31.jpeg" },
            { id: 40, name: "Sweater", price: 59.99, category: "tops", gender: "women", trending: false, image: "https://tse1.mm.bing.net/th/id/OIP.H8DVlAOUBW4of1bB_r29hQHaHf?pid=Api&P=0&h=180" },
            { id: 41, name: "Cardigan", price: 49.99, category: "tops", gender: "women", trending: false, image: "https://tse4.mm.bing.net/th/id/OIP.2gl4KisvVrLm_U-dymduMgHaJQ?pid=Api&P=0&h=180" },
            { id: 42, name: "Hoodie", price: 54.99, category: "tops", gender: "women", trending: false, image: "https://tse4.mm.bing.net/th/id/OIP.TN76TmZq0Qn9WmU0eKzU3gHaLa?pid=Api&P=0&h=180" },
            { id: 43, name: "Tunic Top", price: 39.99, category: "tops", gender: "women", trending: false, image: "https://tse4.mm.bing.net/th/id/OIP.2cd8vql9Ag6PdgcFSAsdAAHaJ4?pid=Api&P=0&h=180" },
            { id: 44, name: "Off-Shoulder Top", price: 34.99, category: "tops", gender: "women", trending: false, image: "https://tse3.mm.bing.net/th/id/OIP.PtwnWJER6lAm-aSWsLXagAHaJ4?pid=Api&P=0&h=180" },
            
            // Women's Products - Shoes
            { id: 45, name: "High Heels", price: 89.99, category: "shoes", gender: "women", trending: false, image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400&h=400&fit=crop" },
            { id: 46, name: "Ankle Boots", price: 109.99, category: "shoes", gender: "women", trending: false, image: "https://tse2.mm.bing.net/th/id/OIP.WfGo7ndfyPpuAySk6y4xIgHaHa?pid=Api&P=0&h=180" },
            { id: 47, name: "Sneakers", price: 79.99, category: "shoes", gender: "women", trending: false, image: "https://tse1.mm.bing.net/th/id/OIP.4AZR4OMNmt3hNVvrcv26MQHaHa?pid=Api&P=0&h=180" },
            { id: 48, name: "Flats", price: 59.99, category: "shoes", gender: "women", trending: false, image: "https://tse2.mm.bing.net/th/id/OIP.m6BCP75sxwh63AOYMHhfsAHaHa?pid=Api&P=0&h=180" },
            { id: 49, name: "Sandals", price: 49.99, category: "shoes", gender: "women", trending: false, image: "https://tse1.mm.bing.net/th/id/OIP.uXioC-oGegQLfcBWEI7-bAHaI9?pid=Api&P=0&h=180" },
            { id: 50, name: "Wedges", price: 69.99, category: "shoes", gender: "women", trending: false, image: "https://tse2.mm.bing.net/th/id/OIP.uHePvEq3qN4W3fuQmyiHGwHaIJ?pid=Api&P=0&h=180" },
            { id: 51, name: "Knee-High Boots", price: 129.99, category: "shoes", gender: "women", trending: false, image: "https://tse1.mm.bing.net/th/id/OIP.2zmiWhhpH5yVtTdIrFeg9QAAAA?pid=Api&P=0&h=180" },
            { id: 52, name: "Pumps", price: 79.99, category: "shoes", gender: "women", trending: false, image: "https://tse2.mm.bing.net/th/id/OIP.BN86j3JE66ctG4nr3NnW8wHaHa?pid=Api&P=0&h=180" },
            { id: 87, name: "Ballet Flats", price: 54.99, category: "shoes", gender: "women", trending: false, image: "https://tse4.mm.bing.net/th/id/OIP.J_SMYBgTTgWbpSpeU9zD3QHaHa?pid=Api&P=0&h=180" },
            { id: 88, name: "Platform Shoes", price: 89.99, category: "shoes", gender: "women", trending: false, image: "https://tse2.mm.bing.net/th/id/OIP.7Xr3fTQ_yX2BDIFpNOQ3TQHaI5?pid=Api&P=0&h=180" },
            { id: 89, name: "Espadrilles", price: 64.99, category: "shoes", gender: "women", trending: false, image: "https://tse4.mm.bing.net/th/id/OIP.5a3ez6L-VuoKrXJtT9gGDQHaD0?pid=Api&P=0&h=180" },
            { id: 90, name: "Mules", price: 74.99, category: "shoes", gender: "women", trending: false, image: "https://i5.walmartimages.com/seo/AURIGATE-Women-S-Wedding-Flat-Sandals-White-Lace-Sandals-Beach-Sandals-Wedding-Party-Dress-White-Dress-Sandals_beac16ca-3035-4198-b7a0-ab9a8a32bd04.6a7d9da1e87e96ed329a4db1d2da2d85.jpeg" },
            { id: 91, name: "Oxford Shoes", price: 94.99, category: "shoes", gender: "women", trending: false, image: "https://tse4.mm.bing.net/th/id/OIP.YSI3a8LgQubBJ5Mwo7Sb4gHaHa?pid=Api&P=0&h=180" },
            { id: 92, name: "Loafers", price: 84.99, category: "shoes", gender: "women", trending: false, image: "https://tse1.mm.bing.net/th/id/OIP.rUTX5pLJAryUxVHUr3S_8AHaHa?pid=Api&P=0&h=180" },
            { id: 93, name: "Flip Flops", price: 19.99, category: "shoes", gender: "women", trending: false, image: "https://tse4.mm.bing.net/th/id/OIP.Z-IVHmZprpVc6QiEKfCwgwHaIA?pid=Api&P=0&h=180" },
            
            // Women's Products - Accessories
            { id: 53, name: "Designer Handbag", price: 149.99, category: "accessories", gender: "women", trending: false, image: "https://tse1.mm.bing.net/th/id/OIP.BhzhVmAYDaa0OJbEBAXQ6gHaHa?pid=Api&P=0&h=180" },
            { id: 54, name: "Pearl Necklace", price: 79.99, category: "accessories", gender: "women", trending: false, image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&h=400&fit=crop" },
            { id: 55, name: "Diamond Earrings", price: 199.99, category: "accessories", gender: "women", trending: false, image: "https://tse1.mm.bing.net/th/id/OIP.OrJ7VWgaGTaXev2hcDHgOQHaHa?pid=Api&P=0&h=180" },
            { id: 56, name: "Silk Scarf", price: 39.99, category: "accessories", gender: "women", trending: false, image: "https://tse4.mm.bing.net/th/id/OIP.T2vXUxeNonUfCQfmQcVl2wHaFj?pid=Api&P=0&h=180" },
            { id: 57, name: "Leather Wallet", price: 49.99, category: "accessories", gender: "women", trending: false, image: "https://tse1.mm.bing.net/th/id/OIP.5KwUCvYegDj9x4XGXyJ1zAHaE7?pid=Api&P=0&h=180" },
            { id: 58, name: "Sunglasses", price: 89.99, category: "accessories", gender: "women", trending: false, image: "https://tse2.mm.bing.net/th/id/OIP.zKWW0OItTLYGcG7k9ddf8QHaF7?pid=Api&P=0&h=180" },
            { id: 59, name: "Bracelet Set", price: 29.99, category: "accessories", gender: "women", trending: false, image: "https://tse2.mm.bing.net/th/id/OIP.hspFbH4YBeH6xRig24vhagHaIB?pid=Api&P=0&h=180" },
            { id: 60, name: "Crossbody Bag", price: 69.99, category: "accessories", gender: "women", trending: false, image: "https://tse1.mm.bing.net/th/id/OIP.J1GewuKj8bVKiRoOzLkhjwHaEL?pid=Api&P=0&h=180" }
        ];
    }

    // Initialize event listeners
    initializeEventListeners() {
        // Navigation
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                this.handleNavigation(link.getAttribute('href').substring(1));
            });
        });

        // Search functionality
        document.getElementById('searchBtn').addEventListener('click', () => {
            this.handleSearch();
        });

        document.getElementById('searchInput').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.handleSearch();
            }
        });

        // Real-time search as user types
        document.getElementById('searchInput').addEventListener('input', (e) => {
            const searchTerm = e.target.value.toLowerCase().trim();
            const clearBtn = document.getElementById('clearSearchBtn');
            
            if (searchTerm.length >= 2) {
                this.handleSearch();
                clearBtn.style.display = 'block';
            } else if (searchTerm.length === 0) {
                this.clearSearchResults();
                clearBtn.style.display = 'none';
            }
        });

        // Clear search button
        document.getElementById('clearSearchBtn').addEventListener('click', () => {
            document.getElementById('searchInput').value = '';
            document.getElementById('clearSearchBtn').style.display = 'none';
            this.clearSearchResults();
        });

        // Filter buttons
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.handleFilter(e.target.getAttribute('data-category'));
            });
        });

        // Cart and Wishlist buttons
        document.getElementById('cartBtn').addEventListener('click', () => {
            this.openModal('cartModal');
        });

        document.getElementById('wishlistBtn').addEventListener('click', () => {
            this.openModal('wishlistModal');
        });

        // Modal close buttons
        document.getElementById('closeCart').addEventListener('click', () => {
            this.closeModal('cartModal');
        });

        document.getElementById('closeWishlist').addEventListener('click', () => {
            this.closeModal('wishlistModal');
        });

        document.getElementById('closeProduct').addEventListener('click', () => {
            this.closeModal('productModal');
        });

        // Cart actions
        document.getElementById('clearCart').addEventListener('click', () => {
            this.clearCart();
        });

        document.getElementById('checkout').addEventListener('click', () => {
            this.checkout();
        });

        // CTA button
        document.querySelector('.cta-btn').addEventListener('click', () => {
            this.handleNavigation('trending');
        });

        // Close modals when clicking outside
        window.addEventListener('click', (e) => {
            if (e.target.classList.contains('modal')) {
                this.closeModal(e.target.id);
            }
        });
    }

    // Handle navigation
    handleNavigation(section) {
        this.currentSection = section;
        
        // Update active nav link
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
        });
        document.querySelector(`[href="#${section}"]`).classList.add('active');

        // Scroll to section
        document.getElementById(section).scrollIntoView({ behavior: 'smooth' });

        // Reset filter for new section
        this.currentFilter = 'all';
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector('.filter-btn').classList.add('active');

        this.renderProducts();
    }

    // Handle search
    handleSearch() {
        const searchTerm = document.getElementById('searchInput').value.toLowerCase().trim();
        console.log('Searching for:', searchTerm);
        
        if (searchTerm === '') {
            this.clearSearchResults();
            this.renderProducts();
            return;
        }

        const filteredProducts = this.products.filter(product => 
            product.name.toLowerCase().includes(searchTerm) ||
            product.category.toLowerCase().includes(searchTerm) ||
            product.gender.toLowerCase().includes(searchTerm)
        );

        console.log('Found products:', filteredProducts.length);
        this.renderSearchResults(filteredProducts);
    }

    // Handle filter
    handleFilter(category) {
        this.currentFilter = category;
        
        // Update active filter button
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-category="${category}"]`).classList.add('active');

        this.renderProducts();
    }

    // Render products based on current section and filter
    renderProducts() {
        let productsToShow = [];

        switch (this.currentSection) {
            case 'trending':
                productsToShow = this.products.filter(p => p.trending);
                break;
            case 'men':
                productsToShow = this.products.filter(p => p.gender === 'men' || p.gender === 'unisex');
                break;
            case 'women':
                productsToShow = this.products.filter(p => p.gender === 'women' || p.gender === 'unisex');
                break;
            default:
                productsToShow = this.products.filter(p => p.trending);
        }

        // Apply category filter
        if (this.currentFilter !== 'all') {
            productsToShow = productsToShow.filter(p => p.category === this.currentFilter);
        }

        // Debug logging
        console.log('Current section:', this.currentSection);
        console.log('Current filter:', this.currentFilter);
        console.log('Products to show:', productsToShow.length);
        console.log('Dress products:', this.products.filter(p => p.category === 'dresses').length);

        this.renderProductGrid(productsToShow, this.currentSection);
    }

    // Render search results
    renderSearchResults(products) {
        // Clear existing search results first
        this.clearSearchResults();
        
        const searchResultsContainer = document.createElement('div');
        searchResultsContainer.id = 'searchResultsSection';
        searchResultsContainer.innerHTML = `
            <div class="section">
                <div class="container">
                    <h2 class="section-title">🔍 Search Results (${products.length} items found)</h2>
                    <div class="products-grid" id="searchResults">
                        ${this.generateProductCards(products)}
                    </div>
                </div>
            </div>
        `;

        // Add new search results after the hero section
        const heroSection = document.querySelector('.hero');
        heroSection.insertAdjacentElement('afterend', searchResultsContainer);
        
        // Scroll to search results
        searchResultsContainer.scrollIntoView({ behavior: 'smooth' });
    }

    // Clear search results
    clearSearchResults() {
        const existingResults = document.getElementById('searchResultsSection');
        if (existingResults) {
            existingResults.remove();
        }
    }

    // Render product grid
    renderProductGrid(products, section) {
        const containerId = section === 'trending' ? 'trendingProducts' : 
                           section === 'men' ? 'menProducts' : 'womenProducts';
        const container = document.getElementById(containerId);
        
        if (container) {
            container.innerHTML = this.generateProductCards(products);
        }
    }

    // Generate product cards HTML
    generateProductCards(products) {
        if (products.length === 0) {
            return `
                <div class="empty-state">
                    <i class="fas fa-search"></i>
                    <h3>No products found</h3>
                    <p>Try adjusting your search or filter criteria.</p>
                </div>
            `;
        }

        return products.map(product => `
            <div class="product-card" onclick="shoppingCart.showProductDetails(${product.id})">
                <div class="product-image">
                    <img src="${product.image}" alt="${product.name}" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
                    <div class="product-image-fallback" style="display: none;">
                        <i class="fas fa-image"></i>
                    </div>
                    ${product.badge ? `<div class="product-badge">${product.badge}</div>` : ''}
                </div>
                <div class="product-info">
                    <h3 class="product-title">${product.name}</h3>
                    <div class="product-price">$${product.price}</div>
                    <div class="product-actions">
                        <button class="btn btn-secondary" onclick="event.stopPropagation(); shoppingCart.toggleWishlist(${product.id})">
                            <i class="fas fa-heart"></i>
                        </button>
                        <button class="btn btn-primary" onclick="event.stopPropagation(); shoppingCart.addToCart(${product.id})">
                            <i class="fas fa-cart-plus"></i> Add to Cart
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
    }

    // Add product to cart
    addToCart(productId) {
        const product = this.products.find(p => p.id === productId);
        if (!product) return;

        const existingItem = this.cart.find(item => item.id === productId);
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            this.cart.push({ ...product, quantity: 1 });
        }

        this.updateCartCount();
        this.showMessage(`${product.name} added to cart!`, 'success');
    }

    // Remove product from cart
    removeFromCart(productId) {
        this.cart = this.cart.filter(item => item.id !== productId);
        this.updateCartCount();
        this.renderCart();
    }

    // Update cart quantity
    updateCartQuantity(productId, change) {
        const item = this.cart.find(item => item.id === productId);
        if (!item) return;

        item.quantity += change;
        if (item.quantity <= 0) {
            this.removeFromCart(productId);
        } else {
            this.updateCartCount();
            this.renderCart();
        }
    }

    // Toggle wishlist
    toggleWishlist(productId) {
        const product = this.products.find(p => p.id === productId);
        if (!product) return;

        const existingIndex = this.wishlist.findIndex(item => item.id === productId);
        if (existingIndex > -1) {
            this.wishlist.splice(existingIndex, 1);
            this.showMessage(`${product.name} removed from wishlist`, 'success');
        } else {
            this.wishlist.push(product);
            this.showMessage(`${product.name} added to wishlist!`, 'success');
        }

        this.updateWishlistCount();
        this.renderWishlist();
    }

    // Remove from wishlist
    removeFromWishlist(productId) {
        const product = this.products.find(p => p.id === productId);
        this.wishlist = this.wishlist.filter(item => item.id !== productId);
        this.updateWishlistCount();
        this.renderWishlist();
        if (product) {
            this.showMessage(`${product.name} removed from wishlist`, 'success');
        }
    }

    // Show product details
    showProductDetails(productId) {
        const product = this.products.find(p => p.id === productId);
        if (!product) return;

        const isInWishlist = this.wishlist.some(item => item.id === productId);
        
        document.getElementById('productDetails').innerHTML = `
            <div class="product-detail">
                <div class="product-detail-image">
                    <img src="${product.image}" alt="${product.name}" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
                    <div class="product-image-fallback" style="display: none;">
                        <i class="fas fa-image"></i>
                    </div>
                </div>
                <div class="product-detail-info">
                    <h2>${product.name}</h2>
                    <div class="product-detail-price">$${product.price}</div>
                    <div class="product-detail-description">
                        Discover this amazing ${product.category} from our ${product.gender}'s collection. 
                        Perfect for any occasion, this item combines style and comfort.
                    </div>
                    <div class="product-actions">
                        <button class="btn btn-secondary" onclick="shoppingCart.toggleWishlist(${product.id})">
                            <i class="fas fa-heart"></i> 
                            ${isInWishlist ? 'Remove from Wishlist' : 'Add to Wishlist'}
                        </button>
                        <button class="btn btn-primary" onclick="shoppingCart.addToCart(${product.id}); shoppingCart.closeModal('productModal')">
                            <i class="fas fa-cart-plus"></i> Add to Cart
                        </button>
                    </div>
                </div>
            </div>
        `;

        this.openModal('productModal');
    }

    // Render cart
    renderCart() {
        const cartItems = document.getElementById('cartItems');
        const cartTotal = document.getElementById('cartTotal');

        if (this.cart.length === 0) {
            cartItems.innerHTML = `
                <div class="empty-state">
                    <i class="fas fa-shopping-cart"></i>
                    <h3>Your cart is empty</h3>
                    <p>Add some items to get started!</p>
                </div>
            `;
            cartTotal.textContent = '0.00';
            return;
        }

        cartItems.innerHTML = this.cart.map(item => `
            <div class="cart-item">
                <div class="item-image">
                    <img src="${item.image}" alt="${item.name}" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
                    <div class="item-image-fallback" style="display: none;">
                        <i class="fas fa-image"></i>
                    </div>
                </div>
                <div class="item-details">
                    <div class="item-title">${item.name}</div>
                    <div class="item-price">$${item.price}</div>
                </div>
                <div class="item-quantity">
                    <button class="quantity-btn" onclick="shoppingCart.updateCartQuantity(${item.id}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button class="quantity-btn" onclick="shoppingCart.updateCartQuantity(${item.id}, 1)">+</button>
                </div>
                <button class="btn btn-danger" onclick="shoppingCart.removeFromCart(${item.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `).join('');

        const total = this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        cartTotal.textContent = total.toFixed(2);
    }

    // Render wishlist
    renderWishlist() {
        const wishlistItems = document.getElementById('wishlistItems');

        if (this.wishlist.length === 0) {
            wishlistItems.innerHTML = `
                <div class="empty-state">
                    <i class="fas fa-heart"></i>
                    <h3>Your wishlist is empty</h3>
                    <p>Add some items you love!</p>
                </div>
            `;
            return;
        }

        wishlistItems.innerHTML = this.wishlist.map(item => `
            <div class="wishlist-item">
                <div class="item-image">
                    <img src="${item.image}" alt="${item.name}" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
                    <div class="item-image-fallback" style="display: none;">
                        <i class="fas fa-image"></i>
                    </div>
                </div>
                <div class="item-details">
                    <div class="item-title">${item.name}</div>
                    <div class="item-price">$${item.price}</div>
                </div>
                <div class="product-actions">
                    <button class="btn btn-primary" onclick="shoppingCart.addToCart(${item.id})">
                        <i class="fas fa-cart-plus"></i>
                    </button>
                    <button class="btn btn-danger" onclick="shoppingCart.removeFromWishlist(${item.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        `).join('');
    }

    // Update cart count
    updateCartCount() {
        const count = this.cart.reduce((sum, item) => sum + item.quantity, 0);
        document.getElementById('cartCount').textContent = count;
    }

    // Update wishlist count
    updateWishlistCount() {
        document.getElementById('wishlistCount').textContent = this.wishlist.length;
    }

    // Clear cart
    clearCart() {
        this.cart = [];
        this.updateCartCount();
        this.renderCart();
        this.showMessage('Cart cleared!', 'success');
    }

    // Checkout
    checkout() {
        if (this.cart.length === 0) {
            this.showMessage('Your cart is empty!', 'error');
            return;
        }

        const total = this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        this.showMessage(`Order placed successfully! Total: $${total.toFixed(2)}`, 'success');
        this.clearCart();
        this.closeModal('cartModal');
    }

    // Open modal
    openModal(modalId) {
        const modal = document.getElementById(modalId);
        modal.style.display = 'block';
        
        if (modalId === 'cartModal') {
            this.renderCart();
        } else if (modalId === 'wishlistModal') {
            this.renderWishlist();
        }
    }

    // Close modal
    closeModal(modalId) {
        document.getElementById(modalId).style.display = 'none';
    }

    // Show message
    showMessage(message, type) {
        // Remove existing messages
        const existingMessages = document.querySelectorAll('.message');
        existingMessages.forEach(msg => msg.remove());

        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${type}`;
        messageDiv.textContent = message;

        document.body.insertBefore(messageDiv, document.body.firstChild);

        setTimeout(() => {
            messageDiv.remove();
        }, 3000);
    }
}

// Initialize the shopping cart when the page loads
let shoppingCart;
document.addEventListener('DOMContentLoaded', () => {
    shoppingCart = new ShoppingCart();
});
