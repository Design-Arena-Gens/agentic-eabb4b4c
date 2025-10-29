const toneSuggestions = [
  "Consider opening with a relatable question to draw viewers in immediately.",
  "Highlight the emotional stakes to make the story more compelling.",
  "Use sensory language to help the audience visualize the scene vividly.",
  "Finish the scene with a memorable call-to-action that reinforces the core message.",
  "Introduce a character quote to humanize the narrative and add authenticity.",
  "Balance pacing by alternating high-energy lines with reflective pauses."
];

const transitionSuggestions = [
  "Add a brief establishing shot to smooth the transition between locations.",
  "Use an audio cue to bridge the energy between scenes.",
  "Mention supporting visuals to reinforce the narration's key point.",
  "Incorporate a branded color motif to unify the visual storytelling."
];

function pickRandom<T>(items: T[]) {
  return items[Math.floor(Math.random() * items.length)];
}

export function generateAISuggestions(script: string) {
  const length = script.trim().length;
  const sentenceCount = script.split(/[.!?]+/).filter(Boolean).length;
  const hasCTA = /call to action|cta|subscribe|sign up|download/i.test(script);

  const insights: string[] = [];

  if (length < 400) {
    insights.push(
      "The script is concise; consider adding more context to build momentum."
    );
  } else if (length > 1200) {
    insights.push(
      "The narrative is substantial. Break it into shorter beats to maintain pacing."
    );
  } else {
    insights.push(
      "The script length is balanced. Focus on sharpening scene-specific details."
    );
  }

  if (sentenceCount < 5) {
    insights.push(
      "Introduce more sentence variety to establish rhythm and voice."
    );
  }

  if (!hasCTA) {
    insights.push(
      "Add a clear call-to-action to guide viewers to the next step." 
    );
  }

  insights.push(pickRandom(toneSuggestions));
  insights.push(pickRandom(transitionSuggestions));

  return insights;
}
