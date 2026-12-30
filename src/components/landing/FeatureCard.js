export function FeatureCard({ icon: Icon, title, description }) {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-8 transition-all hover:border-blue-300 hover:shadow-lg">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-purple-50 opacity-0 transition-opacity group-hover:opacity-100" />
      
      <div className="relative z-10">
        <div className="inline-flex items-center justify-center rounded-lg bg-blue-100 p-3 text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white">
          <Icon className="h-6 w-6" />
        </div>
        
        <h3 className="mt-4 text-xl font-semibold text-gray-900">
          {title}
        </h3>
        
        <p className="mt-2 text-gray-600 leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  );
}
