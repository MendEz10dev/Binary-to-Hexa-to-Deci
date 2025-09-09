import { useEffect } from 'react';

export function FloatingBits() {
  useEffect(() => {
    const bit0 = document.getElementById('bit0');
  const bit1 = document.getElementById('bit1');
  const bit2 = document.getElementById('bit2');
  const bit3 = document.getElementById('bit3');

  const bits = [
    { el: bit0, x: 100, y: 100, dx: 2, dy: 1.5 },
    { el: bit1, x: 300, y: 200, dx: -2.5, dy: 2 },
    { el: bit2, x: 150, y: 400, dx: 1.8, dy: -2 },
    { el: bit3, x: 500, y: 250, dx: -1.5, dy: 2.2 },
  ];

  const animate = () => {
    bits.forEach(bit => {
      bit.x += bit.dx;
      bit.y += bit.dy;

      if (bit.x <= 0 || bit.x >= window.innerWidth - 30) bit.dx *= -1;
      if (bit.y <= 0 || bit.y >= window.innerHeight - 30) bit.dy *= -1;

        bit.el.style.transform = `translate(${bit.x}px, ${bit.y}px)`;
      });

    requestAnimationFrame(animate);
  };

  animate();
}, []);

  return (
    <div className="floating-bits">
      <div className="bit" id="bit0">0</div>
      <div className="bit" id="bit1">1</div>
      <div className="bit" id="bit2">0</div>
    <div className="bit" id="bit3">1</div>
    </div>
  );
}


