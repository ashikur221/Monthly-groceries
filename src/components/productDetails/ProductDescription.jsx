import React from 'react'

const ProductDescription = () => {
  return (
    <div className="space-y-4">
            <p className="text-gray-700 text-sm leading-relaxed">
              Crisp, juicy and naturally sweet, our Fresh & Healthy Apples are handpicked from the finest orchards where nature meets earth. Every apple is carefully selected at the perfect ripeness and handled with care to lock in fresh, raw energy. Our family-run farmers using sustainable methods, these apples are cultivated without harmful chemicals – ensuring purity, freshness, and peace-of-mind in every bite.
            </p>
            <p className="text-gray-700 text-sm leading-relaxed">
              Each apple bursts with vitamins (especially vitamin C), fiber, and powerful antioxidants that help strengthen your immune system, improve digestion, and promote overall wellness. Their natural sweetness makes them a guilt-free treat for any time of the day – whether you pack one in a lunchbox, slice them into salads, bake them into pies or simply enjoy them fresh from the tree.
            </p>
            <p className="text-gray-700 text-sm leading-relaxed">
              These apples aren't just fruit – they're a symbol of wholesome living. They bring together nature's finest production in the simplest, most delicious way. Perfect for kids, families, and anyone who values health without compromising on taste.
            </p>

            {/* Key Points */}
            <div className="mt-6 pt-6 border-t border-gray-200">
              <h3 className="font-semibold text-gray-900 mb-4">Key Points:</h3>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <span className="text-purple-600 font-bold text-lg">✓</span>
                  <span className="text-gray-700 text-sm">100% fresh and pesticide-free</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-purple-600 font-bold text-lg">✓</span>
                  <span className="text-gray-700 text-sm">Rich in Vitamin C and fiber</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-purple-600 font-bold text-lg">✓</span>
                  <span className="text-gray-700 text-sm">Ideal for salads, juices, or snacks</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-purple-600 font-bold text-lg">✓</span>
                  <span className="text-gray-700 text-sm">Sourced directly from organic farms</span>
                </div>
              </div>
            </div>
          </div>
  )
}

export default ProductDescription