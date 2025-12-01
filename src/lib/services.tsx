import { Scissors, Paintbrush, Sparkles, Gem, Droplets, Flower } from 'lucide-react';

export const services = [
  {
    id: 'haircuts-styling',
    icon: <Scissors className="h-8 w-8 text-primary-foreground" />,
    title: 'Haircuts & Styling',
    description: 'Modern cuts, elegant styling, and nourishing treatments for all hair types.',
    subServices: [
      { name: "Women's Haircut", price: "from $90", description: "Includes wash, cut, and blow-dry style." },
      { name: "Men's Haircut", price: "from $60", description: "Includes wash, cut, and style." },
      { name: 'Blowout & Style', price: "from $75", description: "Professional styling for a polished, voluminous look." },
      { name: 'Updo / Formal Styling', price: "from $120", description: "Elegant styling for weddings, proms, or any special occasion." },
    ],
  },
  {
    id: 'color-services',
    icon: <Paintbrush className="h-8 w-8 text-primary-foreground" />,
    title: 'Color Services',
    description: 'From subtle highlights to bold new looks, our color experts use top-of-the-line products.',
    subServices: [
      { name: 'Single Process Color', price: "from $110", description: "All-over color application for a fresh, new look or gray coverage." },
      { name: 'Partial Highlights / Balayage', price: "from $180", description: "Adds dimension and brightness to the top and front sections of your hair." },
      { name: 'Full Highlights / Balayage', price: "from $250", description: "Full head of highlights or hand-painted balayage for a dramatic change." },
      { name: 'Gloss / Toner', price: "from $80", description: "Refreshes color, adds shine, and neutralizes unwanted tones." },
    ],
  },
  {
    id: 'hair-treatments',
    icon: <Droplets className="h-8 w-8 text-primary-foreground" />,
    title: 'Hair Treatments',
    description: 'Revitalize your hair with our deep conditioning and repairing treatments.',
    subServices: [
      { name: 'Deep Conditioning Mask', price: "from $50", description: "Intensely moisturizes and nourishes dry, damaged hair." },
      { name: 'Keratin Smoothing Treatment', price: "from $350", description: "Reduces frizz and curl for smoother, more manageable hair for months." },
      { name: 'Scalp Detox Treatment', price: "from $70", description: "Exfoliates and purifies the scalp to promote healthy hair growth." },
      { name: 'Olaplex Bond Repair', price: "from $60", description: "Repairs broken bonds in the hair shaft, strengthening and protecting from damage." },
    ],
  },
  {
    id: 'skincare-facials',
    icon: <Flower className="h-8 w-8 text-primary-foreground" />,
    title: 'Skincare & Facials',
    description: 'Customized facials and skincare solutions to enhance your natural glow.',
    subServices: [
      { name: 'Signature Glow Facial', price: "from $150", description: "A customized facial to address your specific skin concerns and goals." },
      { name: 'Hydrating HydraFacial', price: "from $199", description: "A non-invasive treatment that cleanses, exfoliates, extracts, and hydrates." },
      { name: 'Anti-Aging Chemical Peel', price: "from $175", description: "Improves skin texture, reduces fine lines, and corrects pigmentation." },
      { name: 'Dermaplaning', price: "from $95", description: "Gently exfoliates the top layer of skin, removing dead skin cells and peach fuzz." },
    ],
  },
  {
    id: 'makeup-beauty',
    icon: <Sparkles className="h-8 w-8 text-primary-foreground" />,
    title: 'Makeup & Beauty',
    description: 'Professional makeup for special events or a lesson to perfect your own look.',
    subServices: [
      { name: 'Full Makeup Application', price: "from $100", description: "Perfect for any event where you want to look your absolute best." },
      { name: 'Bridal Makeup Trial & Day-of', price: "from $450", description: "Ensures your look is perfected and flawless for your wedding day." },
      { name: 'Eyelash Extensions', price: "from $200", description: "Full set of classic or volume lashes for a stunning, natural look." },
      { name: 'Brow Shaping & Tinting', price: "from $50", description: "Defines and enhances your natural brows." },
    ],
  },
  {
    id: 'nail-spa',
    icon: <Gem className="h-8 w-8 text-primary-foreground" />,
    title: 'Nail & Spa Services',
    description: 'Indulge in luxurious manicures, pedicures, and relaxing spa treatments.',
    subServices: [
      { name: 'Classic Manicure', price: "from $45", description: "Includes shaping, cuticle care, massage, and polish." },
      { name: 'Gel Pedicure', price: "from $85", description: "A long-lasting pedicure with gel polish, plus soaking, scrub, and massage." },
      { name: 'Hot Stone Massage (60 min)', price: "from $140", description: "A therapeutic massage using heated stones to ease muscle tension." },
      { name: 'Body Wrap & Scrub', price: "from $180", description: "Exfoliates and hydrates your skin, leaving it smooth and radiant." },
    ],
  },
];
