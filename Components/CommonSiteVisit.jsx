import Image from "next/image";
import CommonButton from "./CommonButton";
import CommonButton2 from "./CommonButton2";

export default function CommonSiteVisit({
    image,
    title,
    description,
    primaryButtonText,
    secondaryButtonText,
    onPrimaryClick,
    onSecondaryClick,
    reverse = false,
}) {
    return (
        <section className="max-w-[1440px] mx-auto py-10 lg:py-[62px] px-5 lg:px-10 xl:px-20">
            <div
                className="flex flex-col-reverse xl:flex-row gap-[1.78rem] "
            >
                {/* Image */}

                <div className="relative w-full max-w-[739px] aspect-[739/477] mx-auto">
                    <Image
                        src={image}
                        alt={title}
                        fill
                        sizes="(max-width: 1280px) 100vw, 739px"
                        className="object-contain"
                    />
                </div>



                {/* Content */}
                <div className="flex flex-col justify-between">
                    <div>
                        <h2 className="common-heading">
                            {title.split("\n").map((line, index) => (
                                <span key={index}>
                                    {line}
                                    <br />
                                </span>
                            ))}
                        </h2>

                        {description && (
                            <p className="mt-8 text-[#2B2B2B] font-medium text-base md:text-xl leading-9">
                                {description}
                            </p>
                        )}
                    </div>
                    <div>
                        {(primaryButtonText || secondaryButtonText) && (
                            <div className="flex flex-col md:flex-row gap-4 mt-10">
                                {primaryButtonText && (
                                    <CommonButton2 onclick={onPrimaryClick} lable={primaryButtonText} />
                                )}

                                {secondaryButtonText && (

                                    <CommonButton onclick={onSecondaryClick} lable={secondaryButtonText} />
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}