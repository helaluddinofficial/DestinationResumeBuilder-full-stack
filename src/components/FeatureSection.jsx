import { featureData } from "../utils/featureData"


const FeatureSection = () => {
  return (
    <section className="container mx-auto mt-20 px-6">
        <h2 className="text-3xl font-bold text-center mb-12">
          Features that Make You Shine ✨
        </h2>
        <div className="grid md:grid-cols-3 gap-8 text-center cursor-pointer">
         {featureData.slice(0,3).map((feature)=>(
            <div className=" border-b shadow-lg shadow-gray-300 hover:bg-gray-500 rounded-lg items-center px-4 py-4" key={feature.id}>
                <h3 className="text-xl md:text-2xl mb-4">{feature.title}</h3>
                <p>{feature.description}</p>
            </div>
         ))}
        </div>
      </section>
  )
}

export default FeatureSection
