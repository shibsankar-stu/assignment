
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('enquireForm');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const payload = Object.fromEntries(data.entries());

    if (!payload.name || !payload.phone || !payload.grade) {
      alert('Please fill all fields before submitting.');
      return;
    }


    console.log('Enquiry submitted:', payload);
    alert('Thank you! Your enquiry has been submitted.');

  
    form.reset();
  });
});


(function(){
  const track = document.getElementById('track');
  const slides = Array.from(track.children);
  if (!slides.length) return;

  // Duplicate slides to make the loop seamless
  slides.forEach(node => {
    const clone = node.cloneNode(true);
    track.appendChild(clone);
  });
})();



  const track = document.querySelector('.logo-track');
  const logos = Array.from(track.children);

  // duplicate logos for infinite scroll
  logos.forEach(logo => {
    const clone = logo.cloneNode(true);
    track.appendChild(clone);
  });

