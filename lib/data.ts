export interface ArticleData {
  title: string;
  subtitle: string;
  heroStat: {
    value: number;
    label: string;
  };
  lede: string;
  paragraphs: string[];
  extraParagraphs: string[];
  timelineEvents: {
    time: string;
    description: string;
  }[];
  sources: {
    name: string;
    url: string;
  }[];
}

export const articleData: ArticleData = {
  title: "Explosion in Monaco injures 3, including Ukrainian tycoon",
  subtitle: "A blast from an explosive device has seriously injured three people at a residential building in Monaco, and the attacker fled to France.",
  heroStat: {
    value: 3,
    label: "Seriously injured",
  },
  lede: "On June 30, 2026, an explosion ripped through a residential building in the principality of Monaco, leaving three people with serious injuries. Among them was a Ukrainian tycoon, whose presence has drawn international attention to the attack. Authorities say the suspected attacker escaped across the border into France.",
  paragraphs: [
    "The blast occurred shortly after noon in the upscale district of La Condamine, according to a spokesperson for Monaco's public security department. The explosive device was reportedly placed in a common hallway of the building, causing structural damage and shattering windows on several floors.",
    "Emergency services arrived within minutes, evacuating residents and cordoning off the area. Three individuals were transported to Princess Grace Hospital with severe wounds; officials confirmed that one of the victims is a well‑known Ukrainian industrialist who has resided in Monaco for the past decade. His identity has not been officially released, but local media have referred to him as a 'Ukrainian tycoon' with interests in energy and metals.",
    "By late afternoon, investigators had identified a suspect who was seen leaving the scene shortly after the explosion. A spokesperson for the Monaco police stated that the individual crossed into France via the A8 motorway and that French authorities have been alerted. An international arrest warrant is being prepared.",
  ],
  extraParagraphs: [
    "The motive remains unclear, though early speculation points to a possible business dispute. The injured tycoon has been involved in several high‑profile legal battles in recent years, but no direct link has been established. 'We are exploring all avenues,' a police representative said, declining to comment on whether the attack was targeted.",
    "Monaco, known for its low crime rate and high concentration of wealthy expatriates, has rarely experienced such violent incidents. The principality's government has assured residents that security measures are being reinforced and that the investigation is progressing swiftly.",
    "As of July 1, the three victims remain in stable condition, though one is still in intensive care. The suspect has not been apprehended, and French gendarmes continue to search the border region. The incident has prompted renewed discussions about security in the microstate, which relies heavily on its reputation as a safe haven.",
  ],
  timelineEvents: [
    {
      time: "12:15 PM",
      description: "Explosive device detonates in a hallway of the residential building in La Condamine.",
    },
    {
      time: "12:20 PM",
      description: "First emergency calls received; fire and police units dispatched.",
    },
    {
      time: "12:45 PM",
      description: "Three injured individuals extracted and rushed to Princess Grace Hospital.",
    },
    {
      time: "1:30 PM",
      description: "Building evacuated and perimeter secured; bomb squad confirms no secondary devices.",
    },
    {
      time: "3:00 PM",
      description: "Police identify a suspect seen leaving the scene; alert sent to French authorities.",
    },
    {
      time: "5:15 PM",
      description: "Monaco officials confirm the suspect fled to France via the A8; international warrant requested.",
    },
    {
      time: "July 1, 2026",
      description: "Victims reported in stable condition; investigation continues with French cooperation.",
    },
  ],
  sources: [
    {
      name: "NPR — Explosion in Monaco injures 3, including Ukrainian tycoon",
      url: "https://www.npr.org/2026/06/30/g-s1-130990/explosion-monaco-ukrainian-tycoon",
    },
  ],
};
// not sure why
// recheck this
// works
// recheck this
// fix later
// not sure why
