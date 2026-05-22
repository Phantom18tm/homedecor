import { FocusCards } from "../components/blurcard";

export function FocusCardsDemo() {
  const cards = [
    {
      title: "Wooden Flooring",
      src: "https://i1-e.pinimg.com/736x/8c/ea/07/8cea076d49aa7a7079ef85d70138f6ba.jpg",
    },
    {
      title: "Wallpapers",
      src: "https://imgs.search.brave.com/DE70jmbxlTvewVMvYoPmY0wncRdrNqa_HLms67XiKF4/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9hc3Nl/dHMuYXJjaGl0ZWN0/dXJhbGRpZ2VzdC5p/bi9waG90b3MvNjk2/NWY3YzNkZjMyYjIw/MjUwZWQwZGJkL21h/c3Rlci93XzE2MDAs/Y19saW1pdC8xLmpw/Zw",
    },
    {
      title: "Artificial Grass",
      src: "https://i1-e.pinimg.com/736x/ee/ab/2c/eeab2ce116043ec82f09b7011b070ac6.jpg",
    },
    {
      title: "Blindings",
      src: "https://i1-e.pinimg.com/1200x/45/35/01/453501c413b5bbaa54cf8b4fbcd17525.jpg",
    },
    {
      title: "The Louvers",
      src: "https://i1-e.pinimg.com/736x/36/b5/f0/36b5f08cc96fcf7ff1ccbb6c05c27aa8.jpg",
    },
    {
      title: "The glass Films",
      src: "https://i1-e.pinimg.com/736x/32/90/cd/3290cdf2f01ce4af3a7466863c2bd40d.jpg",
    },
  ];

  return (
    <div className="mt-12 sm:mt-16 md:mt-20 font-Michroma px-4 sm:px-6">
      <FocusCards cards={cards} />
    </div>
  );
}
