export const blogs = [
  {
    id: "1",
    title: "The Future of Web Design: Crafting Immersive Spatial Interfaces",
    excerpt: "Explore how spatial computing, WebXR, and 3D UI layouts are reshaping traditional 2D flat web screens.",
    author: {
      name: "Aria Thorne",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
      role: "Lead Creative Technologist"
    },
    publishedDate: "July 12, 2026",
    category: "Design",
    coverImage: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1200&auto=format&fit=crop&q=80",
    readTime: "6 min read",
    content: [
      {
        type: "paragraph",
        text: "The web is transitioning from flat, screen-bound rectangles to immersive, multi-dimensional canvases. With the rapid adoption of headsets and AR glasses, spatial computing is no longer a niche playground for game developers—it is the next frontier of web design and development."
      },
      {
        type: "heading",
        text: "Breaking Free From the Grid"
      },
      {
        type: "paragraph",
        text: "For decades, CSS Grid, Flexbox, and media queries have defined how we structure content. In the spatial web, however, depth is a primary layout axis. Interfaces must adapt not just to screen widths, but to viewing distances, angles, and real-world physical environments."
      },
      {
        type: "image",
        url: "https://images.unsplash.com/photo-1592478411213-6153e4ebc07d?w=800&auto=format&fit=crop&q=80",
        caption: "Prototype of a spatial dashboard overlaid on a real-world workspace."
      },
      {
        type: "paragraph",
        text: "Using WebXR standards alongside rendering libraries like Three.js and React Three Fiber, front-end developers can render hardware-accelerated 3D graphics directly in standard browsers without plugins. This means web apps can now place digital furniture in your room, render 3D data graphs on your desk, or immerse you in virtual environments."
      },
      {
        type: "quote",
        text: "Spatial design is not about adding depth for the sake of decoration; it is about providing spatial context to data and interactions that flat screens simply cannot convey."
      },
      {
        type: "paragraph",
        text: "As we move forward, designers must adapt to standard principles of human ergonomics, field of view limits, and gaze/gesture interactions to build pleasant web environments that do not overwhelm the human senses."
      }
    ],
    gallery: [
      "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1558655146-d09347e92766?w=600&auto=format&fit=crop&q=80"
    ]
  },
  {
    id: "2",
    title: "Unlocking Next-Gen Performance with React 19 Server Components",
    excerpt: "Learn how React 19 changes the paradigm of data fetching and client-side bundle reduction using server-first rendering.",
    author: {
      name: "Marcus Vance",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
      role: "Principal Software Architect"
    },
    publishedDate: "July 08, 2026",
    category: "Tech",
    coverImage: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200&auto=format&fit=crop&q=80",
    readTime: "8 min read",
    content: [
      {
        type: "paragraph",
        text: "React 19 represents one of the biggest leaps in frontend architecture since the introduction of hooks. By deeply integrating Server Components, React shifts heavy database lookups and HTML rendering back to the server, resulting in near-zero javascript bundles sent to client browsers."
      },
      {
        type: "heading",
        text: "The Server Component Mental Model"
      },
      {
        type: "paragraph",
        text: "Historically, React has been a client-side powerhouse. With React Server Components (RSC), components can execute fully on the server. You can write database queries or fetch APIs directly inside the component body, and the result is serialized into a lightweight stream that React uses to update the DOM."
      },
      {
        type: "quote",
        text: "React Server Components are not a replacement for client-side interactivity; they are a foundation that allows client components to focus purely on user interaction and state."
      },
      {
        type: "paragraph",
        text: "This architecture solves the 'waterfall fetching' problem. Instead of rendering a shell, firing off useEffect hooks, fetching data, and then re-rendering, data fetching happens right on the server, side-by-side with compilation."
      },
      {
        type: "heading",
        text: "What about Client Components?"
      },
      {
        type: "paragraph",
        text: "To add interactivity, event handlers, or local state, you simply add the 'use client' directive at the top of your file. This creates an clear boundary: static portions of the page compile server-side, and interactive widgets light up once the minimal bundle loads."
      }
    ],
    gallery: [
      "https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1618401471353-b98aedd07871?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&auto=format&fit=crop&q=80"
    ]
  },
  {
    id: "3",
    title: "AI-Driven UX: Designing Adaptive User Journeys",
    excerpt: "How machine learning models embedded on the client-side are building dynamic interfaces that adapt to real-time user intent.",
    author: {
      name: "Sasha Grem",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80",
      role: "Lead Product Designer"
    },
    publishedDate: "June 28, 2026",
    category: "AI",
    coverImage: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=1200&auto=format&fit=crop&q=80",
    readTime: "5 min read",
    content: [
      {
        type: "paragraph",
        text: "Historically, web applications have been static templates populated with dynamic data. A user navigates the same buttons, paths, and filters regardless of their experience level, cognitive load, or specific context. AI-driven UX changes everything by making the interface adapt to the user in real-time."
      },
      {
        type: "heading",
        text: "Predictive Layouts and Intent Analysis"
      },
      {
        type: "paragraph",
        text: "By observing hover trajectories, typing patterns, and navigation speeds, light ML models running directly on the client can predict what action a user is trying to take. If a user seems lost or has double-backed multiple times, the UI can automatically emphasize helper sections or surface relevant shortcuts."
      },
      {
        type: "image",
        url: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=80",
        caption: "UX visual flow depicting dynamic paths based on telemetry."
      },
      {
        type: "paragraph",
        text: "This goes beyond simple recommendations. Dynamic dashboards can reorganize their control cards, hide unused tools, and adjust typography sizing to accommodate different visual conditions or focus levels."
      },
      {
        type: "quote",
        text: "The best interface is the one that disappears. By dynamically adjusting to cognitive states, we can build software that works with the brain, not against it."
      }
    ],
    gallery: [
      "https://images.unsplash.com/photo-1542744094-3a31f103e35f?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=600&auto=format&fit=crop&q=80"
    ]
  },
  {
    id: "4",
    title: "Mastering Tailwind v4: Advanced Customization and Theme Directives",
    excerpt: "Take a deep dive into Tailwind v4's CSS-first theme configuration, removing the need for a tailwind.config.js file.",
    author: {
      name: "Dax Cooper",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80",
      role: "Senior CSS Architect"
    },
    publishedDate: "June 20, 2026",
    category: "DevOps",
    coverImage: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=1200&auto=format&fit=crop&q=80",
    readTime: "7 min read",
    content: [
      {
        type: "paragraph",
        text: "Tailwind CSS v4 introduces a paradigm shift in how we configure utility-first styles. By deprecating the javascript config file in favor of standard CSS custom properties, it makes customization incredibly native and performant."
      },
      {
        type: "heading",
        text: "CSS-First Configuration"
      },
      {
        type: "paragraph",
        text: "Instead of writing complex nested objects inside tailwind.config.js, you configure Tailwind v4 right inside your main CSS file. By using the @theme directive, you can define colors, spacings, fonts, and animation variables directly using CSS syntax."
      },
      {
        type: "quote",
        text: "By making CSS the single source of truth, Tailwind v4 feels closer to raw CSS than ever before, reducing build times and simplifying setup."
      },
      {
        type: "paragraph",
        text: "This enables smooth integrations with standard CSS custom variables, making it trivial to toggle themes dynamically with vanilla javascript by simply modifying attributes on the document body."
      }
    ],
    gallery: [
      "https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&auto=format&fit=crop&q=80"
    ]
  },
  {
    id: "5",
    title: "Building Micro-frontends: Strategies for Scalable Architecture",
    excerpt: "How modern teams split large-scale web systems into isolated, independently deployable React modules.",
    author: {
      name: "Marcus Vance",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
      role: "Principal Software Architect"
    },
    publishedDate: "May 15, 2026",
    category: "Tech",
    coverImage: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=1200&auto=format&fit=crop&q=80",
    readTime: "9 min read",
    content: [
      {
        type: "paragraph",
        text: "Monolithic applications often grow to a size where development velocity stalls and deployments become risky. Micro-frontends offer a solution by dividing the interface into smaller, self-contained applications developed, tested, and deployed by independent teams."
      },
      {
        type: "heading",
        text: "Choosing the Right Integration Strategy"
      },
      {
        type: "paragraph",
        text: "There are multiple ways to bundle micro-frontends: build-time integration, server-side routing, or client-side composition. While build-time integration is easiest, it reinstates dependency coupling. Modern setups prefer module federation at runtime using Vite plugins, allowing individual modules to upgrade dynamically without re-building the container."
      },
      {
        type: "quote",
        text: "Micro-frontends are as much about organizational structure as they are about software architecture. They enable teams to own business verticals from database to DOM."
      },
      {
        type: "paragraph",
        text: "However, micro-frontends are not a free lunch. You must solve for layout consistency, global state synchronizations, duplicate package weights in bundles, and cross-application communication pathways."
      }
    ],
    gallery: [
      "https://images.unsplash.com/photo-1531535934027-667f6dbb28c1?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=600&auto=format&fit=crop&q=80"
    ]
  },
  {
    id: "6",
    title: "The Art of Micro-interactions: Elevating UX from Functional to Delightful",
    excerpt: "Explore the psychological impact of tiny hover states, sound cues, and spring physics on digital interfaces.",
    author: {
      name: "Sasha Grem",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80",
      role: "Lead Product Designer"
    },
    publishedDate: "April 29, 2026",
    category: "Design",
    coverImage: "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=1200&auto=format&fit=crop&q=80",
    readTime: "4 min read",
    content: [
      {
        type: "paragraph",
        text: "A micro-interaction is a single, focused detail that accomplishes one small task—like liking a post, dragging a slider, or seeing a typing indicator. While seemingly insignificant, these animations form the core of a user's emotional relationship with an application."
      },
      {
        type: "heading",
        text: "Why Micro-interactions Matter"
      },
      {
        type: "paragraph",
        text: "They provide immediate visual feedback, keeping the user in the loop. When a user clicks a button, a subtle wave or spring animation acknowledges the action. This eliminates uncertainty and makes interfaces feel reactive and alive."
      },
      {
        type: "quote",
        text: "Functional animation is not ornamentation; it is communication. It guides attention, sets expectations, and builds brand character."
      },
      {
        type: "paragraph",
        text: "By utilizing standard CSS transitions, cubic-bezier timing functions, and SVG animations, developers can craft smooth, non-disruptive feedback loops that transform a dry utility tool into a premium, delightful experience."
      }
    ],
    gallery: [
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1551434678-e076c223a692?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&auto=format&fit=crop&q=80"
    ]
  }
];
