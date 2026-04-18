import React, { useEffect, useRef } from 'react';

/**
 * Renders the 3D poem animation hero section.
 */
export const PoemAnimation = ({ poemHTML, backgroundImageUrl, boyImageUrl }: { poemHTML: string, backgroundImageUrl: string, boyImageUrl: string }) => {
    const contentRef = useRef<HTMLDivElement>(null);

    // This effect handles the responsive scaling of the animation container.
    useEffect(() => {
        function adjustContentSize() {
            if (contentRef.current) {
                const viewportWidth = window.innerWidth;
                const baseWidth = 1000;
                const scaleFactor = viewportWidth < baseWidth ? (viewportWidth / baseWidth) * 0.9 : 1;
                contentRef.current.style.transform = `scale(${scaleFactor})`;
            }
        }

        adjustContentSize();
        window.addEventListener("resize", adjustContentSize);
        return () => window.removeEventListener("resize", adjustContentSize);
    }, []);

    return (
        <header className="hero-section flex items-center justify-center py-20 overflow-hidden bg-white">
            <div className="container flex items-center justify-center">
                <div 
                    ref={contentRef} 
                    className="content relative perspective-1000" 
                    style={{ display: 'block', width: '1000px', height: '562px', transformOrigin: 'center center' }}
                >
                    <div className="container-full relative w-full h-full overflow-hidden rounded-[2rem] shadow-2xl">
                        <div className="animated hue absolute inset-0 z-0 opacity-30"></div>
                        <img className="backgroundImage absolute inset-0 w-full h-full object-cover" src={backgroundImageUrl} alt="An old stone courtyard at dawn" onError={(e: any) => e.target.style.display = 'none'} referrerPolicy="no-referrer" />
                        <img className="boyImage absolute bottom-0 right-0 w-auto h-full object-contain z-20 pointer-events-none" src={boyImageUrl} alt="A man and woman" onError={(e: any) => e.target.style.display = 'none'} referrerPolicy="no-referrer" />
                        
                        <div className="container absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
                            <div className="cube pointer-events-auto">
                                <div className="face top"></div>
                                <div className="face bottom"></div>
                                <div className="face left text" dangerouslySetInnerHTML={{ __html: poemHTML }}></div>
                                <div className="face right text" dangerouslySetInnerHTML={{ __html: poemHTML }}></div>
                                <div className="face front"></div>
                                <div className="face back text" dangerouslySetInnerHTML={{ __html: poemHTML }}></div>
                            </div>
                        </div>

                        <div className="container-reflect absolute inset-0 flex items-center justify-center z-5 opacity-40 pointer-events-none">
                            <div className="cube reflect">
                                <div className="face top"></div>
                                <div className="face bottom"></div>
                                <div className="face left text" dangerouslySetInnerHTML={{ __html: poemHTML }}></div>
                                <div className="face right text" dangerouslySetInnerHTML={{ __html: poemHTML }}></div>
                                <div className="face front"></div>
                                <div className="face back text" dangerouslySetInnerHTML={{ __html: poemHTML }}></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
};
