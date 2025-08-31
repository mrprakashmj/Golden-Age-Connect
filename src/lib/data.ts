export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  imageUrl: string;
  imageHint: string;
  content: string;
};

export const articles: Article[] = [
  {
    slug: 'staying-active-for-a-healthy-heart',
    title: 'Staying Active for a Healthy Heart',
    excerpt: 'Discover simple and effective exercises you can do at home to keep your heart strong and healthy.',
    imageUrl: 'https://picsum.photos/600/400',
    imageHint: 'elderly couple exercising',
    content: `
      <p>Keeping your heart healthy is one of the most important things you can do for your overall well-being. As we get older, regular physical activity becomes even more crucial. But you don't need a gym membership or fancy equipment to stay active. There are many simple and enjoyable ways to get your body moving right from the comfort of your home or neighborhood.</p>
      
      <h3>Why is Activity Important?</h3>
      <p>Regular exercise helps to lower blood pressure, reduce bad cholesterol, manage weight, and improve your mood. For older adults, it also helps maintain balance and flexibility, reducing the risk of falls. The goal is to aim for at least 30 minutes of moderate activity most days of the week.</p>
      
      <h3>Simple Exercises to Try:</h3>
      <ul>
        <li><strong>Walking:</strong> A brisk walk around your block or a local park is a fantastic low-impact exercise.</li>
        <li><strong>Stretching:</strong> Gentle stretches can improve flexibility and reduce stiffness. Try simple arm circles, leg lifts, and torso twists.</li>
        <li><strong>Chair Yoga:</strong> This modified form of yoga allows you to get the benefits of stretching and balance while seated, making it safe and accessible.</li>
        <li><strong>Gardening:</strong> Light gardening activities like weeding or planting can be a great way to get fresh air and gentle exercise.</li>
      </ul>
      
      <p>Remember to start slowly and listen to your body. If you have any health concerns, it's always a good idea to talk to your doctor before beginning a new exercise routine. The most important thing is to find an activity you enjoy and make it a regular part of your life. Your heart will thank you for it!</p>
    `,
  },
  {
    slug: 'navigating-the-internet-safely',
    title: 'Navigating the Internet Safely',
    excerpt: 'Learn key tips to protect your personal information and enjoy the online world with confidence.',
    imageUrl: 'https://picsum.photos/600/400',
    imageHint: 'person using laptop',
    content: `
      <p>The internet is a wonderful tool for connecting with loved ones, learning new things, and managing daily tasks. However, it's also important to be aware of online safety to protect your personal information. With a few simple precautions, you can browse the web with peace of mind.</p>
      
      <h3>1. Create Strong Passwords</h3>
      <p>A strong password is your first line of defense. Avoid using common words or personal information like your birthdate. A good password should be at least 12 characters long and include a mix of uppercase letters, lowercase letters, numbers, and symbols (like !, @, or #).</p>
      
      <h3>2. Be Wary of Phishing Scams</h3>
      <p>"Phishing" is when scammers try to trick you into giving them your personal information by pretending to be a person or company you trust. Be suspicious of emails or messages that create a sense of urgency, ask for your password or financial details, or contain unexpected attachments or links. When in doubt, don't click!</p>

      <h3>3. Look for Secure Websites</h3>
      <p>Before entering any personal information on a website, check if it's secure. Look for "https" at the beginning of the web address and a small padlock icon in the address bar. This means the connection is encrypted and your information is safer.</p>

      <h3>4. Keep Your Software Updated</h3>
      <p>Companies regularly release updates for their software to fix security holes. Make sure your computer's operating system, web browser, and antivirus software are all up to date to protect you from the latest threats.</p>

      <p>By following these tips, you can confidently explore all the great things the internet has to offer. Stay safe and happy browsing!</p>
    `,
  },
  {
    slug: 'delicious-and-nutritious-recipes',
    title: 'Delicious and Nutritious Recipes',
    excerpt: 'Explore easy-to-make recipes that are packed with flavor and essential nutrients for a vibrant life.',
    imageUrl: 'https://picsum.photos/600/400',
    imageHint: 'healthy food',
    content: `
      <p>Eating well is a cornerstone of good health, and it can be a delicious adventure! A balanced diet gives your body the nutrients it needs to stay strong, energetic, and resilient. Here are a couple of simple, nutritious recipes that are easy to prepare and taste wonderful.</p>

      <h3>Heart-Healthy Oatmeal</h3>
      <p>Start your day with a warm bowl of oatmeal, a fantastic source of fiber that's great for your heart.</p>
      <ul>
        <li><strong>Ingredients:</strong> 1/2 cup rolled oats, 1 cup water or milk, a pinch of cinnamon, a handful of berries, and a teaspoon of honey or maple syrup.</li>
        <li><strong>Instructions:</strong> Bring the water or milk to a simmer in a small pot. Stir in the oats and cinnamon. Cook for about 5 minutes, stirring occasionally, until the oats are soft. Pour into a bowl and top with berries and a drizzle of honey.</li>
      </ul>

      <h3>Simple Salmon and Veggies</h3>
      <p>Salmon is rich in omega-3 fatty acids, which are great for brain and heart health. This one-pan meal makes cleanup a breeze.</p>
      <ul>
        <li><strong>Ingredients:</strong> 1 salmon fillet, 1 cup of chopped broccoli, 1/2 sliced bell pepper, 1 tablespoon olive oil, a squeeze of lemon juice, salt, and pepper.</li>
        <li><strong>Instructions:</strong> Preheat your oven to 400°F (200°C). On a baking sheet lined with parchment paper, toss the broccoli and bell pepper with olive oil, salt, and pepper. Place the salmon fillet on the sheet alongside the veggies. Squeeze lemon juice over the salmon and season. Bake for 12-15 minutes, or until the salmon is cooked through and the veggies are tender.</li>
      </ul>

      <p>Enjoying healthy food doesn't have to be complicated. With a few simple ingredients, you can create meals that nourish your body and delight your taste buds.</p>
    `,
  },
];
