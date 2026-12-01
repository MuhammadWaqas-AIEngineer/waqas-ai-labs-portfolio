import { asset } from "@/shared/asset";
// About 3 Section 5 - Gallery (3 columns, parallax-style data-speed)

const COLUMNS = [
    {
        dataSpeed: ".1",
        images: [1, 2, 3, 4, 5, 6].map((n) => asset(`/assets/imgs/tech/tile-${n}.svg`)),
    },
    {
        dataSpeed: ".8",
        images: [4, 5, 6, 1, 2, 3].map((n) => asset(`/assets/imgs/tech/tile-${n}.svg`)),
    },
    {
        dataSpeed: ".1",
        images: [3, 6, 1, 5, 2, 4].map((n) => asset(`/assets/imgs/tech/tile-${n}.svg`)),
    },
];

export default function Section5({ classList = "" }: { classList?: string }) {
    return (
        <section className={`sec-5-about pt-65 pb-65 ${classList || ""}`}>
            <div className="mg-gallery-area fix">
                <div className="container-fluid container-2200">
                    <div className="at-gallery-wrapper">
                        <div className="row gx-30">
                            {COLUMNS.map((col, colIndex) => (
                                <div
                                    key={colIndex}
                                    className="col-lg-4 col-md-4 col-sm-4 col-4"
                                >
                                    <div
                                        className="at-gallery-item-wrapper"
                                        data-speed={col.dataSpeed}
                                    >
                                        {col.images.map((src, imgIndex) => (
                                            <div
                                                key={imgIndex}
                                                className="at-gallery-item mb-30"
                                            >
                                                <span>
                                                    <img
                                                        className="w-100"
                                                        src={src}
                                                        alt="Waqas AI Labs"
                                                        width={620}
                                                        height={780}
                                                        style={{ width: "100%", height: "auto", objectFit: "cover" }} loading="lazy" />
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
