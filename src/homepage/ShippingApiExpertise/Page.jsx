// Example logo imports (replace with your actual logo image paths)
// import bluedartLogo from './logos/bluedart.png';
// import fedexLogo from './logos/fedex.png';
// ...and so on for all logos

const logos = [
  { src: 'https://bofrike.in/wp-content/uploads/2021/05/blue-dart-logo.png', alt: 'Blue Dart' },
  { src: 'https://1000logos.net/wp-content/uploads/2021/04/Fedex-logo.png', alt: 'FedEx' },
  { src: 'https://logos-world.net/wp-content/uploads/2020/08/DHL-Symbol.png', alt: 'DHL' },
  { src: 'https://logos-world.net/wp-content/uploads/2020/10/United-States-Postal-Service-Logo-1993-present.jpg', alt: 'United States Postal Service' },
  { src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSrTPzLjv8a7rmfzNH00qDbztTs8MghZ-q9-w&s', alt: 'Aramex' },
  { src: 'https://www.freelogovectors.net/wp-content/uploads/2019/07/delhivery-logo.jpg', alt: 'Delhivery' },
  
  // Add all other logos here, with correct path and alt
];

function ShippingApiExpertise() {
  return (
    <div style={{ padding: '24px', maxWidth: '1000px', margin: '0 auto' }}>
      <h1 style={{ textAlign: 'center', fontWeight: 'bold', fontSize: '2rem', marginBottom: '16px' }}>
        We are Experts in API Integrations
      </h1>
      <p style={{ textAlign: 'left', marginBottom: '16px', fontSize: '1.2rem' }}>
        Shipping API Expertise
      </p>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
        gap: '36px 44px',
        alignItems: 'center',
        justifyItems: 'center'
      }}>
        {logos.map((logo, idx) => (
          <img
            key={idx}
            src={logo.src}
            alt={logo.alt}
            style={{ maxHeight: '50px', objectFit: 'contain', maxWidth: '120px' }}
          />
        ))}
      </div>
    </div>
  );
}

export default ShippingApiExpertise;

