/**
 * BraveTech EU DefTech Forge Romania (Sep - Nov 2026).
 * Facts and photos for the spotlight section on the home page.
 */

export interface GalleryPhoto {
  src: string;
  width: number;
  height: number;
  /** Describes what is in the photo, for screen readers */
  alt: string;
  /** Short label shown on the tile and in the viewer */
  caption: string;
  /** CSS object-position for the cropped tile */
  focus?: string;
}

export const FORGE_PHOTOS: GalleryPhoto[] = [
  {
    src: "/assets/bravetech-interview.jpg",
    width: 1800,
    height: 1199,
    alt: "Simonel being interviewed on camera next to the BraveTech EU DefTech Forge Romania banner, with the Romanian and EU flags behind him",
    caption: "On camera at the Forge",
    focus: "50% 32%",
  },
  {
    src: "/assets/bravetech-podium.jpg",
    width: 1800,
    height: 1199,
    alt: "Simonel presenting the agenda at a podium bearing the Land Forces Academy crest",
    caption: "Presenting the agenda",
    focus: "58% 30%",
  },
  {
    src: "/assets/bravetech-test-ground.jpg",
    width: 1800,
    height: 1199,
    alt: "Simonel, seen from behind, looking over the test ground while a soldier points out an area",
    caption: "Test ground walkthrough",
    focus: "50% 40%",
  },
  {
    src: "/assets/bravetech-field-walk.jpg",
    width: 1372,
    height: 1500,
    alt: "Simonel in a blue jacket checking his phone while walking across the field next to a man in camouflage",
    caption: "In the field",
    focus: "45% 45%",
  },
  {
    src: "/assets/bravetech-observation-deck.jpg",
    width: 1800,
    height: 1199,
    alt: "Simonel talking with a man in camouflage and a person in a high-visibility vest on a glass-railed platform",
    caption: "On the observation deck",
    focus: "30% 50%",
  },
  {
    src: "/assets/bravetech-field-team.jpg",
    width: 1199,
    height: 1800,
    alt: "Simonel and a woman, both wearing event badges, walking across the test field",
    caption: "Across the test field",
    focus: "50% 62%",
  },
];
