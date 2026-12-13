// Every word on the home page lives in this file.
// A string that starts with [TODO Ziyi] shows on the page as a grey placeholder.
// List every gap with  rg -F "[TODO Ziyi]" src

export const TODO = "[TODO Ziyi]";

export const profile = {
  name: "Ziyi Cao",
  mark: "Ziyi",
  place: "Singapore",
  // Change this whenever the page changes. The masthead reads it.
  updated: "December 2026",

  intro: "Living life to the fullest.",

  facts: [
    { label: "University", value: "National University of Singapore, Year 2" },
    {
      label: "Studying",
      value: "Business Administration (Finance) and Social Sciences (Economics)",
    },
    { label: "2nd Major", value: "Performing Arts (Music)" },
    {
      label: "Orchestra",
      value: "Double bass, NUS Symphony Orchestra and NUS Wind Symphony",
    },
    {
      label: "Newsletter",
      value: "Merlion Macro. [TODO Ziyi] the other newsletters, with their names",
    },
  ],

  // Keep these exactly as they read on the CV.
  experience: [
    {
      org: "Monetary Authority of Singapore",
      role: "[TODO Ziyi] role and team as on the CV",
      dates: "[TODO Ziyi] dates",
    },
    {
      org: "Agricultural Bank of China Singapore",
      role: "Corporate credit. [TODO Ziyi] role title as on the CV",
      dates: "[TODO Ziyi] dates",
    },
    {
      org: "Apeiron",
      role: "Head of the FICC desk. [TODO Ziyi] one plain line on what Apeiron is",
      dates: "[TODO Ziyi] dates",
    },
  ],

  writing: [
    {
      label: "Newsletter",
      title: "Merlion Macro",
      note: "[TODO Ziyi] link, and one plain line on what it covers",
    },
    {
      label: "Other",
      title: "",
      note: "[TODO Ziyi] the other newsletters, with names and links",
    },
  ],

  projects: [
    {
      label: "[TODO Ziyi] year",
      title: "",
      note: "[TODO Ziyi] project name, one line on what it does, and a link",
    },
  ],

  music: [
    {
      label: "Orchestra",
      title: "NUS Symphony Orchestra",
      note: "Double bass.",
    },
    {
      label: "Wind Symphony",
      title: "NUS Wind Symphony",
      note: "Double bass.",
    },
    {
      label: "Other",
      title: "",
      note: "[TODO Ziyi] recordings, concerts, or delete this row",
    },
  ],
};

// A null href keeps the link pointing at the contact section until the real address is in.
export const links = {
  cv: { label: "CV (PDF)", href: null as string | null, todo: "[TODO Ziyi] the CV PDF, and which version if you keep more than one" },
  email: { label: "Email", href: null as string | null, todo: "[TODO Ziyi] email address" },
  linkedin: { label: "LinkedIn", href: "https://www.linkedin.com/in/cziyi", todo: "" },
  github: { label: "GitHub", href: null as string | null, todo: "[TODO Ziyi] GitHub profile link" },
};
