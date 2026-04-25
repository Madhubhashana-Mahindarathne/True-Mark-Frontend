export const Integrations = () => {
  const tools = [
    'Google Drive', 'Dropbox', 'Slack', 'Salesforce', 'Microsoft 365', 'Zapier'
  ]

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-black text-truemark-purple-dark mb-6">
          Connect with your stack
        </h2>
        <p className="text-lg text-truemark-purple-medium/60 mb-16 max-w-xl mx-auto">
          Workflow isn't finished until the data is where it needs to be.
        </p>

        <div className="flex flex-wrap justify-center gap-4 md:gap-8">
          {tools.map((tool) => (
            <div 
              key={tool}
              className="px-8 py-6 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 font-bold text-truemark-purple-medium"
            >
              {tool}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
