const topLinks = ["Blog", "Company", "Careers", "About", "Contact Us", "Enquiry"];

const topUL = document.getElementById("top-links");

topLinks.forEach(link => {
    const li = document.createElement("li");
    const a = document.createElement("a");
    a.textContent = link;
    a.href = "#";
    li.appendChild(a);
    topUL.appendChild(li);

})


const mainLinks = ["Home", "Framework", "Services", "Products", "Portfolio"];

const mainUL = document.getElementById("main-links");

mainLinks.forEach(link => {
    const li = document.createElement("li");
    const a = document.createElement("a");
    a.textContent = link;
    a.href = "#";
    a.className ="hover:text-red-600 cursor-pointer"
    li.appendChild(a);
    mainUL.appendChild(li);
});


const CategoryL = ["Sports Technology", "Digital Transformation", "Sports Management", "Coaching & Development", "Case Studies", "Sports Development"];
const CList = document.getElementById("categoryList");

CategoryL.forEach(category => {
    const li = document.createElement("li");
    const button = document.createElement("button");
    button.className = "flex items-center w-full text-left py-1 px-2 rounded text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark-hover:bg-gray-700"
    const span = document.createElement("span");
    span.className = "flex-1";
    span.textContent = category;

    button.appendChild(span);
    li.appendChild((button));
    CList.appendChild(li);
});


const Tags = ["AI coaching","AI communication",
"AI in sport",
"AI in sports",
"AI prompting",
"ASOIF",
"BWF",
"Badmintoo",
"ChatGPT",
"Claude",
"LLMs",
"LMS",
"Paris 2025",
"badminton",
"coaching conference",
"computer vision",
"data security",
"digital strategy",
"ethical AI",
"governance",
"innovation",
"international federations",
"membership development",
"productivity",
"sports governance",
"sports technology"];

const TagsC = document.getElementById("TagsContainer");
Tags.forEach(tag => {
   
    
    const span = document.createElement("span");
    span.className = "flex h-fit items-center gap-1 font-semibold bg-gray-100 text-gray-800 group-hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:group-hover:bg-gray-600 p-1 text-xs rounded px-2 py-0.5 cursor-pointer";
    span.textContent = tag;

    TagsC.appendChild(span);


});


const blogs = [
    {
        title:"The Future of Coaching: AI Revolution at BWF Coaching Conference 2025",
        link: "/blog/bwf-coaching-conference-ai-future-coaching",
        image: "https://www.sporterp.co.uk/_next/image?url=%2Fimages%2Fblog%2Fbwf-coaching-conference-2025.jpg%3Fv1&w=1920&q=75",
        tags: ["Uncategorized", "BWF", "AI coaching"],
        author: "Stefan Ljutzkanov",
        authorImg: "/images/team/Stefan_Ljutzkanov.png?v1",
        date: "August 21, 2025",
        readTime: "5 min read",
        desc: "Join Stefan Ljutzkanov at the BWF Coaching Conference in Paris as he unveils groundbreaking research on AI transformation in coaching."
    },
    {
      title: "AI Assisted Content Creation",
      link: "/blog/ai-assisted-content-creation",
      image: "https://www.sporterp.co.uk/_next/image?url=%2Fimages%2Fblog%2Fasoif-case.png%3Fv1&w=1920&q=75",
      tags: ["Uncategorized", "ASOIF", "sports technology"],
      author: "SportERP Team",
      authorImg: "/images/blog/authors/sporterp-team.png",
      date: "April 11, 2025",
      readTime: "4 min read",
      desc: "SportERP collaborates with ASOIF to explore the future of an AI content creation for International Federations."
    }
];

const container = document.getElementById("blogContainer");
blogs.forEach(blog => {
    const article = document.createElement("article");
    article.className = "p-4 bg-white rounded-lg border border-gray-200 shadow-md dark:bg-gray-800 dark:border-gray-700";

//Title


const h2 = document.createElement("h2");
h2.className = "my-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white";
const titleLink = document.createElement("a");
titleLink.href = blog.link;
titleLink.textContent = blog.title;
h2.appendChild(titleLink);

//Image
const imgWrapper = document.createElement("div");
imgWrapper.className = "relative h-48 mb-5 rounded-lg overflow-hidden";
const img = document.createElement("img");
img.src = blog.image;
img.alt = blog.title;
img.className = "object-cover w-full h-full";
imgWrapper.appendChild(img);

//Description
const desc = document.createElement("p");
desc.className = "mb-4 font-light text-gray-500 dark:text-gray-400 line-clamp-2";
desc.textContent = blog.desc;


//tags
const tagWrapper = document.createElement("div");
tagWrapper.className = "flex flex-wrap gap-2 mb-2";
blog.tags.forEach(tagText => {
    const tag = document.createElement("span");
    tag.className = "bg-gray-100 text-gray-800 text-xs font-semibold px-2.5 py-0.5 rounded dark:bg-gray-700 dark:text-gray-300 cursor-pointer";
    tag.textContent = tagText;
    tagWrapper.appendChild(tag);
})













article.appendChild(h2);
article.appendChild(imgWrapper);
article.appendChild(desc);
article.appendChild(tagWrapper);
container.appendChild(article);

})
