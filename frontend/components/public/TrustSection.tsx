export function TrustSection() {
  return (
    <section className="bg-primary-50 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Why Choose Us?</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            We provide trusted, verified property listings with comprehensive details
            to help you make informed decisions.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="text-4xl mb-4">✅</div>
            <h3 className="text-xl font-semibold mb-2">Verified Listings</h3>
            <p className="text-gray-600">
              All properties are verified and regularly updated for accuracy.
            </p>
          </div>
          
          <div className="text-center">
            <div className="text-4xl mb-4">📸</div>
            <h3 className="text-xl font-semibold mb-2">High-Quality Media</h3>
            <p className="text-gray-600">
              Browse through detailed photos and virtual tours of each property.
            </p>
          </div>
          
          <div className="text-center">
            <div className="text-4xl mb-4">💬</div>
            <h3 className="text-xl font-semibold mb-2">Easy Inquiries</h3>
            <p className="text-gray-600">
              Contact property owners directly through our secure inquiry system.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
