const MockData = {
    orders: Array.from({ length: 50 }, (_, i) => ({
        id: `#ORD-${1000 + i}`,
        customer: ['John Doe', 'Jane Smith', 'Mike Johnson', 'Sarah Wilson', 'Robert Brown'][Math.floor(Math.random() * 5)],
        item: ['Margherita Pizza', 'Veggie Burger', 'Pasta Alfredo', 'Green Salad'][Math.floor(Math.random() * 4)],
        price: `$${(Math.random() * 50 + 10).toFixed(2)}`,
        status: ['Completed', 'Pending', 'Cancelled'][Math.floor(Math.random() * 3)],
        date: new Date(Date.now() - Math.random() * 1000000000).toLocaleDateString()
    })),

    hotels: Array.from({ length: 15 }, (_, i) => ({
        id: i + 1,
        name: ['Green Valley Resort', 'Eco Stay', 'The Pub Central', 'Nature Inn', 'Zen Resort'][i % 5] + ' ' + (i + 1),
        location: ['Downtown', 'Uptown', 'Suburb', 'Beachside', 'Mountain View'][i % 5],
        rating: (Math.random() * 1.5 + 3.5).toFixed(1),
        status: i % 4 === 0 ? 'Inactive' : 'Active',
        revenue: `$${(Math.random() * 10000 + 5000).toFixed(0)}`,
        tables: 10 + (i * 2),
        image: `https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=250&fit=crop`
    })),

    users: Array.from({ length: 40 }, (_, i) => ({
        id: i + 1,
        name: ['Alice Freeman', 'Bob Martin', 'Charlie Sheen', 'David Goggins', 'Eve Online'][i % 5] + ' ' + (i + 1),
        email: `user${i+1}@example.com`,
        phone: `+1 555-010${i}`,
        totalOrders: Math.floor(Math.random() * 50),
        status: i % 5 === 0 ? 'Blocked' : 'Active',
        joined: new Date(Date.now() - Math.random() * 2000000000).toLocaleDateString()
    })),

    restaurants: Array.from({ length: 20 }, (_, i) => ({
        id: i + 1,
        name: ['The Green Bistro', 'Spicy Garden', 'Pasta Palace', 'Burger House', 'Sushi Zen', 'Taco Town'][i % 6] + ' ' + (i + 1),
        cuisine: ['Italian', 'Indian', 'American', 'Japanese', 'Mexican', 'Chinese'][i % 6],
        location: ['Downtown', 'Uptown', 'Suburb', 'Main Street'][i % 4],
        rating: (Math.random() * 1.5 + 3.5).toFixed(1),
        status: i % 5 === 0 ? 'Closed' : 'Open',
        avgPrice: `$${(Math.random() * 30 + 15).toFixed(0)}`,
        image: `https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&h=250&fit=crop`
    })),

    bookings: Array.from({ length: 30 }, (_, i) => ({
        id: `#BK-${2000 + i}`,
        customerName: ['Alice Freeman', 'Bob Martin', 'Charlie Sheen', 'David Goggins', 'Eve Online'][i % 5] + ' ' + (i + 1),
        hotelName: ['Green Valley Resort', 'Eco Stay', 'The Pub Central', 'Nature Inn', 'Zen Resort'][i % 5],
        tableNumber: Math.floor(Math.random() * 20) + 1,
        guests: Math.floor(Math.random() * 6) + 1,
        date: new Date(Date.now() + Math.random() * 1000000000).toLocaleDateString(),
        time: ['12:00 PM', '1:30 PM', '7:00 PM', '8:30 PM', '9:00 PM'][Math.floor(Math.random() * 5)],
        status: ['Confirmed', 'Pending', 'Seated', 'Completed'][Math.floor(Math.random() * 4)]
    })),

    analytics: {
        revenueMonthly: [4500, 5200, 4800, 6100, 5900, 7200, 8100, 7800, 9200, 8800, 10500, 12450],
        orderFrequency: [120, 150, 180, 220, 300, 450, 400, 350, 500, 600, 750, 800],
        popularCuisines: [
            { name: 'Italian', count: 450 },
            { name: 'Indian', count: 380 },
            { name: 'Mexican', count: 320 },
            { name: 'Japanese', count: 290 }
        ],
        peakHours: [5, 10, 15, 20, 45, 80, 120, 90, 60, 40, 20, 10] // Hourly distribution
    },

    systemHealth: {
        apiStatus: 'Healthy',
        uptime: '99.98%',
        responseTime: '124ms',
        errorRate: '0.02%'
    }
};

window.MockData = MockData;
