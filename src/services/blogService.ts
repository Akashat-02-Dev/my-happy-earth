import { BlogPost } from "@/types/blog";

// Mock data simulating LinkedIn posts
const MOCK_BLOGS: BlogPost[] = [
  {
    id: "1",
    title: "Revolutionizing Sustainable Packaging with My Happy Earth",
    excerpt: "We are thrilled to announce our latest breakthrough in biodegradable packaging solutions. Our new jute-based composite material offers the durability of plastic with zero environmental footprint.",
    content: `
      <p>We are thrilled to announce our latest breakthrough in biodegradable packaging solutions. Our new jute-based composite material offers the durability of plastic with zero environmental footprint.</p>
      <br/>
      <img src="https://images.unsplash.com/photo-1605600659873-d808a13a4d2d?auto=format&fit=crop&q=80" alt="Sustainable Packaging" class="w-full h-64 object-cover rounded-2xl my-6" />
      <p>At My Happy Earth, we've always believed that sustainability shouldn't come at a compromise. For years, the industry has struggled to find a truly viable alternative to single-use plastics that is both cost-effective and durable. Today, we're changing that.</p>
      <br/>
      <p><strong>Key Highlights:</strong></p>
      <ul>
        <li>100% Biodegradable within 90 days</li>
        <li>Water-resistant coating derived from plant wax</li>
        <li>Strength-to-weight ratio comparable to synthetic polymers</li>
      </ul>
      <br/>
      <p>This innovation is just the beginning. We're committed to pushing the boundaries of what's possible in eco-friendly manufacturing. Join us on this journey towards a greener planet.</p>
      <br/>
      <p>#Sustainability #EcoFriendly #Innovation #MyHappyEarth #GreenTech</p>
    `,
    date: "Feb 28, 2026",
    author: {
      name: "Sarah Jenkins",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80",
      role: "Sustainability Director"
    },
    image: "https://images.unsplash.com/photo-1542601906990-b4d3fb7d5c73?auto=format&fit=crop&q=80",
    tags: ["Innovation", "Sustainability", "Packaging"],
    readTime: "3 min read",
    linkedinUrl: "https://www.linkedin.com/company/my-happy-earth"
  },
  {
    id: "2",
    title: "Why Jute is the Future of Fashion",
    excerpt: "Forget fast fashion. The future is durable, breathable, and completely natural. Discover why major brands are switching to Jute for their upcoming collections.",
    content: `
      <p>Forget fast fashion. The future is durable, breathable, and completely natural. Discover why major brands are switching to Jute for their upcoming collections.</p>
      <br/>
      <img src="https://images.unsplash.com/photo-1581338834647-b0fb40704e21?auto=format&fit=crop&q=80" alt="Sustainable Fabrics" class="w-full h-64 object-cover rounded-2xl my-6" />
      <p>Jute, often called the 'Golden Fiber', has been used for centuries, but it's recently seeing a massive resurgence in the high-fashion world. Why? Because consumers are demanding transparency and sustainability.</p>
      <br/>
      <p>Unlike cotton, jute requires minimal water and no pesticides to grow. It enriches the soil it grows in and absorbs CO2 at a rate significantly higher than most trees.</p>
      <br/>
      <p>We're proud to be at the forefront of this movement, supplying premium grade Jute to some of the world's most forward-thinking designers.</p>
      <br/>
      <p>#Fashion #SustainableFashion #Jute #Textiles #EcoStyle</p>
    `,
    date: "Feb 20, 2026",
    author: {
      name: "David Chen",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80",
      role: "Product Lead"
    },
    image: "https://images.unsplash.com/photo-1594223274512-ad4803739b7c?auto=format&fit=crop&q=80",
    tags: ["Fashion", "Trends", "Materials"],
    readTime: "4 min read",
    linkedinUrl: "https://www.linkedin.com/company/my-happy-earth"
  },
  {
    id: "3",
    title: "Community Cleanup Drive: 2026 Recap",
    excerpt: "What an incredible turnout! Over 500 volunteers joined us this weekend to clean up our local beaches and parks. Here are the highlights.",
    content: `
      <p>What an incredible turnout! Over 500 volunteers joined us this weekend to clean up our local beaches and parks. Here are the highlights.</p>
      <br/>
      <div class="grid grid-cols-2 gap-4 my-6">
        <img src="https://images.unsplash.com/photo-1562684759-f5291b65a900?auto=format&fit=crop&q=80" alt="Cleanup Volunteers" class="w-full h-40 object-cover rounded-xl" />
        <img src="https://images.unsplash.com/photo-1618477461853-5f8dd68aa2c5?auto=format&fit=crop&q=80" alt="Cleanup Action" class="w-full h-40 object-cover rounded-xl" />
      </div>
      <p>We collected over 2 tons of plastic waste, which will be sent to our recycling partners to be given a new life. It's moments like these that remind us of the power of community.</p>
      <br/>
      <p>A huge thank you to everyone who participated, and to our sponsors who provided refreshments and equipment. Together, we are making a tangible difference.</p>
      <br/>
      <p>Want to join the next one? Sign up for our newsletter to stay updated!</p>
      <br/>
      <p>#Community #Cleanup #Environment #Volunteer #Impact</p>
    `,
    date: "Feb 15, 2026",
    author: {
      name: "Sarah Jenkins",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80",
      role: "Sustainability Director"
    },
    image: "https://images.unsplash.com/photo-1618477461853-5f8dd68aa2c5?auto=format&fit=crop&q=80",
    tags: ["Community", "Events", "Impact"],
    readTime: "2 min read",
    linkedinUrl: "https://www.linkedin.com/company/my-happy-earth"
  },
  {
    id: "4",
    title: "5 Simple Swaps for a Plastic-Free Kitchen",
    excerpt: "Going zero-waste doesn't have to be overwhelming. Start small with these 5 easy swaps that will instantly reduce your household plastic waste.",
    content: `
      <p>Going zero-waste doesn't have to be overwhelming. Start small with these 5 easy swaps that will instantly reduce your household plastic waste.</p>
      <br/>
      <img src="https://images.unsplash.com/photo-1584622050111-993a426fbf0a?auto=format&fit=crop&q=80" alt="Kitchen Swaps" class="w-full h-64 object-cover rounded-2xl my-6" />
      <ol>
        <li><strong>Beeswax Wraps</strong> instead of Cling Film.</li>
        <li><strong>Glass Jars</strong> for bulk storage instead of plastic containers.</li>
        <li><strong>Wooden Scrub Brushes</strong> instead of synthetic sponges.</li>
        <li><strong>Solid Dish Soap</strong> instead of liquid bottles.</li>
        <li><strong>Reusable Produce Bags</strong> (like our Jute ones!) instead of plastic bags.</li>
      </ol>
      <br/>
      <p>Small changes add up to big impacts over time. Which swap will you try first?</p>
      <br/>
      <p>#ZeroWaste #KitchenHacks #SustainableLiving #Tips #PlasticFree</p>
    `,
    date: "Feb 10, 2026",
    author: {
      name: "Emily Wilson",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80",
      role: "Content Manager"
    },
    image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80",
    tags: ["Lifestyle", "Tips", "Zero Waste"],
    readTime: "3 min read",
    linkedinUrl: "https://www.linkedin.com/company/my-happy-earth"
  },
  {
    id: "5",
    title: "The Art of Upcycling: Turning Trash into Treasure",
    excerpt: "Don't throw it away! Learn how to transform old furniture and clothes into unique, stylish pieces for your home and wardrobe.",
    content: `
      <p>Don't throw it away! Learn how to transform old furniture and clothes into unique, stylish pieces for your home and wardrobe.</p>
      <br/>
      <img src="https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&q=80" alt="Upcycling Projects" class="w-full h-64 object-cover rounded-2xl my-6" />
      <p>Upcycling is more than just a trend; it's a creative way to reduce waste and give old items a second life. From painting old dressers to patching up jeans with fun fabrics, the possibilities are endless.</p>
      <br/>
      <p><strong>Top 3 Beginner Projects:</strong></p>
      <ul>
        <li>Turning glass jars into candle holders</li>
        <li>Repurposing old t-shirts into tote bags</li>
        <li>Refinishing a wooden chair with non-toxic paint</li>
      </ul>
      <br/>
      <p>Get creative and share your projects with us!</p>
      <br/>
      <p>#Upcycling #DIY #SustainableLiving #Creative #ZeroWaste</p>
    `,
    date: "Feb 05, 2026",
    author: {
      name: "David Chen",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80",
      role: "Product Lead"
    },
    image: "https://images.unsplash.com/photo-1503694987629-9479c96df37c?auto=format&fit=crop&q=80",
    tags: ["DIY", "Upcycling", "Creative"],
    readTime: "5 min read",
    linkedinUrl: "https://www.linkedin.com/company/my-happy-earth"
  },
  {
    id: "6",
    title: "Sustainable Gardening for Beginners",
    excerpt: "Start growing your own food today. A guide to creating an eco-friendly garden, no matter how small your space is.",
    content: `
      <p>Start growing your own food today. A guide to creating an eco-friendly garden, no matter how small your space is.</p>
      <br/>
      <img src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&q=80" alt="Urban Gardening" class="w-full h-64 object-cover rounded-2xl my-6" />
      <p>Gardening connects us to the earth and provides fresh, organic produce. Even if you only have a balcony, you can grow herbs, tomatoes, and more.</p>
      <br/>
      <p><strong>Tips for Success:</strong></p>
      <ul>
        <li>Choose native plants that require less water</li>
        <li>Compost your kitchen scraps for natural fertilizer</li>
        <li>Avoid chemical pesticides—use companion planting instead</li>
      </ul>
      <br/>
      <p>Happy planting!</p>
      <br/>
      <p>#Gardening #Sustainable #Organic #Nature #GreenThumb</p>
    `,
    date: "Jan 28, 2026",
    author: {
      name: "Sarah Jenkins",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80",
      role: "Sustainability Director"
    },
    image: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&q=80",
    tags: ["Gardening", "Nature", "Organic"],
    readTime: "4 min read",
    linkedinUrl: "https://www.linkedin.com/company/my-happy-earth"
  }
];

// In a real implementation, this service would fetch from an API
export const blogService = {
  getAllPosts: async (): Promise<BlogPost[]> => {
    try {
      // Try to fetch from our secure API route
      const response = await fetch('/api/blogs');
      if (response.ok) {
        const data = await response.json();
        // If we got valid data back, use it
        if (Array.isArray(data) && data.length > 0) {
          return data;
        }
      }
    } catch (error) {
      console.warn("API fetch failed, using mock data:", error);
    }
    // Fallback to mock data
    return MOCK_BLOGS;
  },
  
  getPostById: async (id: string): Promise<BlogPost | undefined> => {
    // Fetch all posts (cached or fresh) to find the specific one
    const posts = await blogService.getAllPosts();
    return posts.find(post => post.id === id);
  }
};
