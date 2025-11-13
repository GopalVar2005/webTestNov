Project Title: webTestNov

Yeh ek chhota, clean aur fast React + Vite + Tailwind CSS project hai. Iska use tum quick prototypes banane, UI components test karne ya phir basic React + Tailwind setup samajhne ke liye kar sakte ho. README ko simple aur Hinglish tone mein rakha gaya hai taaki har cheez easily samajh aaye.

Description

Is project mein ek basic storefront demo bana hua hai jo FakeStore API se products fetch karke screen par show karta hai.
Vite fast dev server deta hai, React UI handle karta hai, aur Tailwind CSS styling ko simple aur utility-based banata hai.

Agar tum modern frontend ka ek lightweight starter template chahte ho, toh yeh project perfect hai.

Code Ka Simple Workflow (Hinglish Explanation)

App start hota hai → src/main.jsx se.
Yahan createRoot use hota hai jo <App /> ko DOM par mount karta hai.

Main component → src/App.jsx
Ismei important states hoti hain:
products, loading, error, query.

Data Fetching → Component mount hote hi
useEffect FakeStore API ko call karta hai:
https://fakestoreapi.com/products
Data aate hi products ko update kiya jata hai aur loading false ho jata hai.

Search Functionality →
Navbar se search input aata hai (onSearch prop),
Fir useMemo se products ko real-time filter kiya jata hai.

Rendering →
Filtered products ko map karke ProductCard banaya jata hai.
Har card image, title, price aur button show karta hai.

Error & Loading →
Agar API fail ho jaye toh error message dikh jata hai.
Loading ke time pe simple loading text show hota hai.
