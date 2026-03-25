import { client } from "@/config/client";

export interface Review {
  id: number;
  name: string;
  date: string;
  rating: 5;
  text: string;
}

export const reviewsSummary = {
  totalReviews: 20,
  averageRating: 5.0,
  fiveStarPercentage: 100,
  googleReviewUrl: "#",
};

export const reviews: Review[] = [
  {
    id: 1,
    name: "Lucy Austen",
    date: "4 months ago",
    rating: 5,
    text: "I truly cannot thank Bill, his son and amazing team enough. From being very creative when conceptualising the ideas for our front garden and driveways, to the most wonderful perfectionist finish. They have been as absolute pleasure to have working on our property. They have been the most professional, caring, understanding, thoughtful, creative, clean, tidy, friendly workmen we have had. Bill and his team just personify the upmost in professionalism and superior service. They have gone above and beyond to ensure the best finish and even saved and re seated my many lavender bushes and installed our beautiful new trees. Our neighbours have daily commented how lovely, friendly and tidy they were. Bill and his team have such skill and professional artistry and I am recommending him and his team to anyone and everyone. Having work done on your property is always a worry, but Bill and his team have always allayed any concerns and have checked in with us daily. I have watched as my overgrown mess of land/garden has been transformed into an absolute stunner of landscaped joy. Thank you Bill and team for turning our overgrown space into somewhere we can be proud of. I literally can't stop looking out the windows and walking around looking at it.",
  },
  {
    id: 2,
    name: "Scott Howes",
    date: "2 years ago",
    rating: 5,
    text: "We found Bill on Google and from his first visit to the end of our project, we can't speak highly enough of him and his team. We had very specific and detailed plans for our back garden and Bill met all our requirements. He worked in a calm way and nothing was too much trouble, even when we had to deviate slightly from the original plans. His standards are so high and this is important to us. He and his team were so tidy, at the end of every day over the 2-3 weeks you almost wouldn't know they'd been here. Total respect for our property and our neighbours. And the end result, just wow. Bill has given us everything we wanted. We truly can't recommend him enough. If you want landscaping, choose Bill and his team.",
  },
  {
    id: 3,
    name: "Sarah Justice",
    date: "5 years ago",
    rating: 5,
    text: "Bill & his team were amazing from start to finish. Quick to turn a quote around, and then happy to amend to meet our wants, even half way through when I wanted to adapt the plans, nothing was too much trouble. Our driveway looks amazing, I'd highly recommend Langham paving and landscapes. They also transformed an area to the side of our bungalow, we asked for them to concrete it, not only did they concrete it they put extra time and effort to make it look amazing. Excellent price, reliable and clean and tidy.",
  },
  {
    id: 4,
    name: "Switch Electrical",
    date: "4 months ago",
    rating: 5,
    text: "I have been in the trade 30 years and I can honestly say Bill and his team have an old school work ethic which is rare to find these days. I am very particular because of my experience and rarely do I find trades that I would consider craftsmen. Bill and his team are definitely that. Good at their jobs. Attention to detail and nothing is too much trouble. The site management and the logistical management are excellent. Clean and efficient. You will not find a better team to landscape your property!",
  },
  {
    id: 5,
    name: "Mark Neal",
    date: "9 months ago",
    rating: 5,
    text: "Wish I could give them 6 stars! The work they've done for us is simply outstanding. Bill and his team took care of every detail in the transformation of our garden. From a space that we don't use to something that we absolutely love. Bill is such a nice guy and it's been great to put trust in someone like that. They are total experts - just keep them fed with coffee and biscuits - you won't regret it!",
  },
  {
    id: 6,
    name: "John K",
    date: "4 years ago",
    rating: 5,
    text: "Bill and his team were fantastic from start to finish. Bill is very responsive, professional and knowledgeable. He listened to what we wanted and provided advice and options, and the final result (anthracite porcelain slabs) was better than we had expected. Friendly, early to start work and accommodating. Very good price for the quality of service and products. 10 out 10.",
  },
  {
    id: 7,
    name: "Shan Orr-Ewing",
    date: "2 years ago",
    rating: 5,
    text: "Bill et al built me a beautiful new drive way. He and his team were kind and considerate and worked harder than I have ever seen, clearing up and finishing on time. Bill arranged the work for the drop down curb and everything went smoothly. My neighbour is going to use Bill for his driveway now. Always on time and keeping me up to date. Highly recommend.",
  },
  {
    id: 8,
    name: "Jessica Ashton",
    date: "11 months ago",
    rating: 5,
    text: "Bill and his team built us a fabulous patio on the beach. They were so knowledgeable about the drainage, and gave us some great advice. From start to finish they have all been incredible and I can't recommend them highly enough! So helpful nothing was too much trouble, and a wonderful end product! Thank you.",
  },
];
