const { PrismaClient } = require('@prisma/client')

const prisma = new PrismaClient()

const sampleNews = [
  {
    title: "Growing Support for Dual Citizenship Among Indian Diaspora",
    content: `
      The Indian diaspora worldwide is increasingly voicing support for dual citizenship rights, with community leaders across the United States, Canada, United Kingdom, and Australia organizing advocacy campaigns.

      Recent surveys indicate that over 80% of OCI (Overseas Citizen of India) card holders believe they should have the right to maintain Indian citizenship alongside their adopted country's citizenship. The current system requires Indians to surrender their Indian citizenship when acquiring citizenship of another country, creating significant emotional and practical challenges.

      "We are Indians by blood, by culture, and by heart," says Ravi Patel, an OCI holder from California who has been advocating for dual citizenship for over a decade. "The requirement to surrender our Indian citizenship feels like being forced to cut ties with our motherland."

      The advocacy movement has gained momentum with the formation of several grassroots organizations dedicated to this cause. These groups are working to present a unified voice to the Government of India, highlighting the economic and cultural contributions of the Indian diaspora to both India and their adopted countries.

      Legal experts suggest that dual citizenship could boost remittances to India, currently over $100 billion annually, and strengthen India's soft power globally. The diaspora's expertise in technology, healthcare, and business could benefit India significantly if they could maintain stronger legal ties to their homeland.

      The movement continues to grow, with online petitions gathering hundreds of thousands of signatures and community meetings being organized in major cities with significant Indian populations.
    `,
    excerpt: "The Indian diaspora worldwide is increasingly voicing support for dual citizenship rights, with community leaders organizing advocacy campaigns across multiple countries.",
    source: "Community Research",
    imageUrl: "https://images.unsplash.com/photo-1524293368677-b3246f281e9f?w=400",
  },
  {
    title: "OCI Card Limitations: Real Stories from the Community",
    content: `
      While the OCI (Overseas Citizen of India) card provides certain benefits, many holders face significant limitations that affect their ability to maintain strong connections with India.

      Property ownership restrictions, inability to vote, limited access to certain scholarships, and bureaucratic challenges when dealing with Indian government services are among the top concerns raised by the community.

      Priya Sharma, an OCI holder from Toronto, shares her experience: "When my grandmother fell ill in Delhi, I faced numerous bureaucratic hurdles trying to handle her medical care and property matters. As an OCI holder, I couldn't make certain decisions that would have been simple as an Indian citizen."

      The limitations extend beyond personal matters. OCI holders cannot:
      - Vote in Indian elections
      - Hold constitutional posts
      - Purchase agricultural land
      - Access certain government scholarships
      - Work in government jobs (with some exceptions)

      These restrictions create a sense of being caught between two worlds, where OCI holders feel neither fully Indian nor completely detached from their homeland.

      Business owners face particular challenges, with some sectors requiring Indian citizenship for ownership or investment. This limits the diaspora's ability to contribute to India's economic growth through direct investment and entrepreneurship.

      The emotional toll is significant. Many OCI holders describe feeling like "second-class citizens" in their homeland, unable to participate fully in India's democratic process or contribute to policy discussions that affect the country they still consider home.

      These real-world challenges fuel the growing movement for dual citizenship, as the community seeks recognition that goes beyond the current OCI framework.
    `,
    excerpt: "OCI card holders face significant limitations in property ownership, voting rights, and government services, creating challenges in maintaining strong connections with India.",
    source: "Community Testimonials",
    imageUrl: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400",
  },
  {
    title: "Economic Impact: How Dual Citizenship Could Benefit India",
    content: `
      Economic analysts suggest that granting dual citizenship to the Indian diaspora could significantly boost India's economy through increased remittances, foreign investment, and knowledge transfer.

      Current remittances from the Indian diaspora exceed $100 billion annually, making India the world's largest recipient of remittances. Dual citizenship could potentially increase this flow by strengthening emotional and legal ties to India.

      Dr. Ramesh Gupta, an economist specializing in diaspora contributions, explains: "When people have full citizenship rights, they invest more emotionally and financially in a country. Dual citizenship could unlock billions in additional investment."

      The tech sector stands to benefit significantly. Indian-origin professionals in Silicon Valley, many holding senior positions at major tech companies, could contribute more directly to India's digital economy if they maintained citizenship rights.

      Investment opportunities would expand dramatically. Currently, certain sectors and investment types are restricted for non-citizens. Dual citizenship would allow diaspora Indians to:
      - Invest directly in strategic sectors
      - Purchase agricultural and commercial land
      - Start businesses without partnership restrictions
      - Contribute to political campaigns and advocacy

      Healthcare is another sector where dual citizenship could yield benefits. Indian-origin doctors and researchers abroad could more easily collaborate with Indian institutions, potentially accelerating medical research and healthcare improvements.

      The knowledge economy would also benefit from easier movement of professionals between India and their adopted countries. This could accelerate technology transfer and innovation in both directions.

      Countries like Ireland and Italy have seen significant economic benefits from diaspora engagement following the introduction of dual citizenship provisions. India could potentially see similar or greater benefits given the size and success of its diaspora.

      The economic argument for dual citizenship is compelling, with potential benefits far outweighing administrative costs.
    `,
    excerpt: "Economic analysts suggest dual citizenship could boost India's economy through increased remittances, foreign investment, and knowledge transfer from the diaspora.",
    source: "Economic Analysis",
    imageUrl: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=400",
  }
]

async function seedNews() {
  try {
    // Find the admin user
    const admin = await prisma.user.findUnique({
      where: { email: 'a3mahalanabis@gmail.com' }
    })

    if (!admin) {
      console.error('Admin user not found. Please run create-admin.js first.')
      return
    }

    console.log('Adding sample news articles...')

    for (const article of sampleNews) {
      const created = await prisma.newsArticle.create({
        data: {
          ...article,
          authorId: admin.id
        }
      })
      console.log(`Created article: ${created.title}`)
    }

    console.log('✅ Sample news articles added successfully!')
    
  } catch (error) {
    console.error('Error seeding news articles:', error)
  } finally {
    await prisma.$disconnect()
  }
}

seedNews()
