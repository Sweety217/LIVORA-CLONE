function HeadingSection({title, description}) {
    return(
        <>
        <div className="text-center py-6 sm:py-8 md:py-10 px-4">
            <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-medium">{title}</h2>
        <p className="text-sm sm:text-base md:text-lg max-w-2xl mx-auto mt-3 md:mt-5">{description}</p>
        </div>
        </>
    )
}
export default HeadingSection;