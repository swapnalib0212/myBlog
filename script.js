
const contactInfo = [
  {icon:  "📞", text:"+44 2081 293528"},
  {icon: "✉️", text: "info@sporterp.co.uk"}
];

const topLinks = [
  "Blog", 
  "Company", 
  "Careers", 
  "About", 
  "Contact us", 
  "Enquiry"
];


const navbarItems = [
    "Home",
    "Framework",
    "Services",
    "Products",
    "Portfolio",
    
];

function renderNavbar() {
    const navbar = document.getElementById("navbar");
    const nav = document.createElement("nav");
    nav.className = "flex items-center justify-between px-6 py-4 bg-blue-100";
    const logo = document.createElement("div");
    logo.innerHTML = `<span class="text-2xl font-bold text-gray-800">Sport<span class="text-blue-600">ERP</span></span>`;
    nav.appendChild(logo);

    const ul = document.createElement("ul");
     ul.className = "hidden md:flex space-x-4 font-medium";

    navbarItems.forEach(item => {
        const li = document.createElement("li");
        li.textContent = item;
         li.className = "text-black hover:text-gray-600 cursor-pointer";
        ul.appendChild(li);

    });

    nav.appendChild(ul);

     const actions = document.createElement("div");
    actions.className = "flex items-center space-x-4";

    const loginBtn = document.createElement("button");
    loginBtn.textContent = "Log In";
    loginBtn.className = "text-gray-700 hover:text-blue-600";

    const getStartedBtn = document.createElement("button");
    getStartedBtn.textContent = "Get Started";
    getStartedBtn.className = "bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700";

    actions.appendChild(loginBtn);
    actions.appendChild(getStartedBtn);

    nav.appendChild(actions);

    navbar.appendChild(nav);


    const topBar = document.createElement("div");
    topBar.className = "bg-pink-50 text-sm";

    const topWrapper = document.createElement("div");
    topWrapper.className = "max-w-7xl mx-auto px-4 flex justify-between items-center py-2";

    const leftContact = document.createElement("div");
    leftContact.className = "flex space-x-6 text-gray-700";
    contactInfo.forEach(c => {
      const span = document.createElement("span");
      span.textContent = `${c.icon} ${c.text}`;
      leftContact.appendChild(span);
    });
}
renderNavbar();






function renderHero() {
    const hero = document.getElementById("hero");
    const section = document.createElement("section");
    section.className = "relative bg-cover bg-center text-center text-white h-[400px]flex items-center justify-center"
    section.style.backgroundImage ="url('https://images.unsplash.com/photo-1521412644187-c49fa049e84d?auto=format&fit=crop&w=1600&q=80')";


     const overlay = document.createElement("div");
  overlay.className = "absolute inset-0 bg-black bg-opacity-50";
  section.appendChild(overlay);

  // Content wrapper
  const content = document.createElement("div");
  content.className = "relative z-10 max-w-3xl mx-auto px-4";

    const title = document.createElement("h1");
    title.textContent = "SportERP Blog";
    title.className = "text-4xl md:text-6xl font-bold mb-4";
   content.appendChild(title);

    const subtitle = document.createElement("p");
    subtitle.textContent = "Insights, trends, and strategies for sports organization in the digital age";
    subtitle.className = "text-lg md:text-xl mb-8";
     content.appendChild(subtitle);

    const searchWrapper = document.createElement("div");
    searchWrapper.className = "max-w-2xl mx-auto bg-white rounded-lg shadow flex items-center px-4 py-3";

    const searchIcon = document.createElement("span");
    searchIcon.className = "text-gray-400 mr-3";
    searchIcon.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-4.35-4.35M10 18a8 8 0 100-16 8 8 0 000 16z"/></svg>';
    
    
    const search = document.createElement("input");
    search.type = "text";
    search.placeholder = "Search articles...";
    search.id = "searchInput";
    search.className = "flex-1 outline-none text-gray-800 text-lg";
   

    searchWrapper.appendChild(searchIcon);
    searchWrapper.appendChild(search);

    content.appendChild(searchWrapper);
    section.appendChild(content)
    hero.appendChild(section);

     search.addEventListener("input", (e) => {
    console.log("Searching for:", e.target.value); // later we will use this for filtering blogs
  });
}
  
    
    renderHero();






function renderLayout() {
    const layout = document.getElementById("layout");
    const wrapper = document.createElement("div");
    wrapper.className = "flex gap-6 px-6 py-10 max-w-7xl mx-auto";

    const sidebar = document.createElement("aside");
    sidebar.id = "filters";
    sidebar.className = "w-1/4 bg-white rounded-lg shadow p-6 space-y-6";

    const sidebarTitle = document.createElement("h2");
    sidebarTitle.textContent ="Filter Articles";
    sidebarTitle.className = "text-xl font-semibold border-b pb-2";
    sidebar.appendChild(sidebarTitle);

    const main = document.createElement("main");
    main.className = "w-3/4";

    const heading = document.createElement("h2");
    heading.textContent = "All Articles";
    heading.className ="text-2xl font-semibold mb-6";
    main.appendChild(heading);

    const blogList = document.createElement("div");
    blogList.id = "blogList";
    blogList.className = "grid grid-cols-1 md:grid-cols-2 gap-6";
    main.appendChild(blogList);

    wrapper.appendChild(sidebar);
    wrapper.appendChild(main);

    layout.appendChild(wrapper);
}
    renderLayout();





const categories = [
    " Sports Technology",
    "Sports Management",
    "Digital Transformation",
    "Coaching and Development",
    "Case Studies",
    "Sports Development"
    ];

const tags = [
  "AI coaching",
  "AI communication",
  "AI in sport",
  "AI in sports",
  "sports technology",
  "analytics"];

function renderSidebar() {
    const sidebar = document.getElementById("filters");

    
        const title = document.createElement("h2");
        title.textContent = "Filter Articles";
        title.className = "text-xl font-semibold border-b pb-2 mb-4";
        sidebar.appendChild(title);


        const catTitle = document.createElement("h3");
        catTitle.textContent = "Categories";
        catTitle.className = "text-lg font-medium mb-2";
        sidebar.appendChild(catTitle);

            const catList = document.createElement("ul");
            catList.className = "space-y-2";
            categories.forEach(cat => {
                const li = document.createElement("li");
                li.textContent = cat;
                li.className = "cursor-pointer text-gray-700 hover:text-blue-600 transition-colors";
                li.style.cursor = "pointer";
                catList.appendChild(li);
            });                                                                                              
        
            sidebar.appendChild(catList);   
    
  
         const tagTitle = document.createElement("h3");
         tagTitle.textContent = "Tags";
         tagTitle.className = "text-lg font-medium mt-6 mb-2";
         sidebar.appendChild(tagTitle);
         

         const tagWrapper = document.createElement("div");
         tagWrapper.className = "flex gap-2";
         tags.forEach(tag =>  {
            const span = document.createElement("span");
            span.textContent = tag;
            span.className = "px-3 py-1 text-sm border-gray-300 rounded-full cursor-pointer hover:bg-blue-50 hover:border-blue-400 transition";
            
            tagWrapper.appendChild(span);
         });
         sidebar.appendChild(tagWrapper)
        }
         renderSidebar();



const blogs = [
    {
        id: 1,
        title: "The Future of Coaching: AI Revolution at BWF Coaching Conference 2025",
        content: "Join Stefan Ljutzkanov at the BWF Coaching Conference in Paris as he unveils groundbreaking",
        category: "Sports Technology",
        author: "Stefan Ljutzkanov",
        tags: ["AI coaching"],
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTwRPby9OB1hKOBn3M6xvc98iEiurUPAFuOiw&s"
    },
    {
      id: 2,
        title: "AI Assisted Content Creation",
        content: "SportERP collaborates with ASOIF to explore the future of an AI content creation for International Federations.",
        category: "sports technology",
        author: "SportERP Team",
        tags: ["ASOIF"],
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS6afolGuLH2c9IABfWXA_TIhOeZI6L1omKCA&s"
    },

    {
      id: 3,
        title: "The Role of Technology in Sport: Insights from ASOIF Workshop",
        content: "Key takeaways from the recent ASOIF workshop on technology adoption in international sports federations",
        category: "sports technology",
        author: "SportERP Team",
        tags: ["ERP"],
        image: "https://wp.technologyreview.com/wp-content/uploads/2023/06/192826007_tree_tech_1200-1.png?w=1200"
    },

    {
      id: 4,
        title: "The Hidden Risks of AI in Sports Organisations",
        content: "AI is revolutionizing sports organizations, but with great power comes great responsibility. Learn how to",
        category: "sports technology",
        author: "SportERP Team",
        tags: ["ERP", ""],
        image: "https://m.foolcdn.com/media/dubs/images/An_AI_chip._2.width-880.jpg"
    },

    {
      id: 5,
        title: "How to 'talk' to an AI for Best Results?",
        content: "Learn how to communicate effectively with AI models to get the most relevant and useful responses.",
        category: "Sports Development",
        author: "SportERP Team",
        tags: ["AI prompting"],
        image: "https://www.iqraconsultancy.in/static/media/5-AI-Advancements.jpg.9b15a46c9568c7105498.jpeg"
    },
  
    {
      id: 6,
        title: "Empowering Badminton: BWF's Member Development",
        content: "SportERP collaborates with the Badminton World Federation (BWF) to develop a data-driven approach",
        category: "Sports Development",
        author: "SportERP Team",
        tags: ["AI prompting"],
        image: "https://t4.ftcdn.net/jpg/03/23/82/99/360_F_323829966_H32wLhoouiPinJ66KyggCvqQ2dFPuuQ1.jpg"
    }
]



function renderBlogs(blogArray) {
  const blogList = document.getElementById("blogList");
  blogList.innerHTML = "";
  blogList.className = "grid grid-cols-1 md:grid-cols-2 gap-6";
  


  blogArray.forEach((blog) => {
    const card = document.createElement("div");
    card.className =
      "bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden border border-gray-200 cursor-pointer w-full";

    // Thumbnail
    if (blog.image) {
      const img = document.createElement("img");
      img.src = blog.image;
      img.alt = blog.title;
      img.className = "w-40 h-40 object-cover rounded-t-lg";

      card.appendChild(img);
    }

    // Card Content
    const contentWrapper = document.createElement("div");
    contentWrapper.className = "p-5";

    // Tags
    const tagWrapper = document.createElement("div");
    tagWrapper.className = "flex flex-wrap gap-2 mb-3";
    blog.tags.forEach((tag) => {
      const span = document.createElement("span");
      span.textContent = tag || "Uncategorized";
      span.className =
        "px-2 py-1 text-xs font-medium bg-gray-100 text-gray-700 rounded-md";
      tagWrapper.appendChild(span);
    });
    contentWrapper.appendChild(tagWrapper);

    // Title
    const title = document.createElement("h3");
    title.textContent = blog.title;
    title.className =
      "text-lg font-semibold text-gray-900 mb-2 hover:text-blue-600";
    contentWrapper.appendChild(title);

    // Excerpt
    const excerpt = document.createElement("p");
    excerpt.textContent = blog.content.substring(0, 100) + "...";
    excerpt.className = "text-sm text-gray-600 mb-4";
    contentWrapper.appendChild(excerpt);

    // Meta Info
    const meta = document.createElement("div");
    meta.className = "flex items-center text-sm text-gray-500 gap-2";

    const author = document.createElement("span");
    author.textContent = blog.author;

    const dot = document.createElement("span");
    dot.textContent = "•";

    const category = document.createElement("span");
    category.textContent = blog.category;

    meta.appendChild(author);
    meta.appendChild(dot);
    meta.appendChild(category);

    contentWrapper.appendChild(meta);

    card.appendChild(contentWrapper);

    // Add click event
    card.addEventListener("click", () => {
      console.log("Clicked blog:", blog.title);
    });

    blogList.appendChild(card);
  });
}





 renderBlogs(blogs);  