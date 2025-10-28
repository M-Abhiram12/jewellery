import React, { useEffect, useState } from 'react';
import { Splide, SplideSlide } from '@splidejs/react-splide';
import { HiAdjustments } from 'react-icons/hi';
import { FaInstagram, FaFacebookF, FaYoutube } from "react-icons/fa";
import axios from 'axios';
import '@splidejs/react-splide/css';
import { useDispatch, useSelector } from 'react-redux';
import { setfiltershow, setShownav, resproduct } from '../slices/NavSlice';
import Filter from './Filter';

export default function Home() {
    const dispatch = useDispatch();
    const { filtershow, product } = useSelector((state) => state.Nav)
    const [loading, setLoading] = useState(false);
    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true)
                let res = await axios.get('https://mocki.io/v1/5a53c61f-cdb8-4350-a922-9a5e4af516c5')
                dispatch(resproduct((res.data)))
                console.log(res.data)
            } catch (error) {
                console.log("axios error", error)
            } finally {
                setLoading(false)
            }
        }
        fetchData()
        dispatch(setShownav(false))
    }, [dispatch])

    return (
        <div className='main_home'>

            {filtershow && <Filter />}
            <div className='circle_main_div'>
                <div className='circle_div'>
                    <div className="circle">
                        <img src='/images/earrings.jpeg' alt='ring' />
                    </div>
                    <h2 className='circle_text'>Earrings</h2>
                </div>
                <div className='circle_div'>
                    <div className="circle">
                        <img src='/images/neckles.jpeg' alt='ring' />
                    </div>
                    <h2 className='circle_text'>Necklacs</h2>
                </div>
                <div className='circle_div'>
                    <div className="circle">
                        <img src='/images/braclets.jpeg' alt='ring' />
                    </div>
                    <h2 className='circle_text'>Rings</h2>
                </div>
                <div className='circle_div'>
                    <div className="circle">
                        <img src='/images/braclets2.jpeg' alt='ring' />
                    </div>
                    <h2 className='circle_text'>Bangles</h2>
                </div>
            </div>
            <div className='banner_main_div'>
                <h2 className='banner_text'>Shop by Trend</h2>
                <div>
                    <Splide aria-label="My Favorite Images"
                        options={{
                            type: 'loop',          // makes it infinite
                            autoplay: true,        // enables auto slide
                            interval: 3000,        // time between slides (in ms)
                            speed: 500,           // transition speed (in ms)
                            pauseOnHover: true,    // pauses when hovering
                            arrows: false,         // hides prev/next arrows
                            pagination: true,      // shows dots
                            perPage: 1,
                            pauseOnFocus: true,
                            rewind: true,      // one image at a time
                        }}
                    >
                        <SplideSlide>
                            <div className='ban_slide'>
                                <img src="/images/rings.jpeg" alt='image1' />
                            </div>
                        </SplideSlide>
                        <SplideSlide>
                            <div className='ban_slide'>
                                <img src="/images/braclets.jpeg" alt="image2" />
                            </div>
                        </SplideSlide>
                        <SplideSlide>
                            <div className='ban_slide'>
                                <img src="/images/neckles.jpeg" alt="image2" />
                            </div>
                        </SplideSlide>
                        <SplideSlide>
                            <div className='ban_slide'>
                                <img src="/images/earrings.jpeg" alt="image2" />
                            </div>
                        </SplideSlide>
                    </Splide>
                </div>
            </div>

            <div className='mostly_main_div'>
                <div className='mostly_text_filter'>
                    <h2 className='mostly_text'>Mostly Bought</h2>
                    <HiAdjustments onClick={() => dispatch(setfiltershow(true))} size={28} className='filter_icon' />
                </div>

                <div className='mostly_div'>
                    {loading && <h2>Loading....</h2>}
                    {product && product.slice(0, 6).map((item) => (
                        <div className='mostly_content_div' key={item.id}>
                            <img className='mostly_images' src={item.image} alt={item.name} />
                            <p className='mostly_name'>{item.name}</p>
                            <div className='price_div'>
                                <h5 className='mostly_offerprice'>₹{item.price}</h5>
                                <h3 className='mostly_price'>₹{item.offerPrice}</h3>
                            </div>
                        </div>
                    ))}

                </div>

            </div>
            <div className='mostly_main_div'>
                <div className='mostly_text_filter'>
                    <h2 className='mostly_text'>New Arrivals</h2>
                    <HiAdjustments size={28} className='filter_icon' />
                </div>

                <div className='mostly_div'>
                    {loading && <h2>Loading....</h2>}
                    {product && product.slice(0, 6).map((item) => (
                        <div className='mostly_content_div' key={item.id}>
                            <img className='mostly_images' src={item.image} alt={item.name} />
                            <p className='mostly_name'>{item.name}</p>
                            <div className='price_div'>
                                <h5 className='mostly_offerprice'>₹{item.price}</h5>
                                <h3 className='mostly_price'>₹{item.offerPrice}</h3>
                            </div>
                        </div>
                    ))}

                </div>

            </div>
            <div className='mostly_main_div'>
                <div className='mostly_text_filter'>
                    <h2 className='mostly_text'>Top picks</h2>
                    <HiAdjustments size={28} className='filter_icon' />
                </div>

                <div className='mostly_div'>
                    {loading && <h2>Loading....</h2>}
                    {product && product.slice(0, 6).map((item) => (
                        <div className='mostly_content_div' key={item.id}>
                            <img className='mostly_images' src={item.image} alt={item.name} />
                            <p className='mostly_name'>{item.name}</p>
                            <div className='price_div'>
                                <h5 className='mostly_offerprice'>₹{item.price}</h5>
                                <h3 className='mostly_price'>₹{item.offerPrice}</h3>
                            </div>
                        </div>
                    ))}

                </div>

            </div>

            <div className='footer_div'>
                <div className='faq_div'>
                    <h2>FAQ</h2>
                    <p>Is there cash on devilery availble</p>
                    <p>Return policy</p>
                    <p>How we trust you</p>
                    <p>How much gold is mixed in jewellery</p>
                </div>
                <div className='followHome_main'>
                    <h2>Follow-us</h2>
                    <div className='home_follow_us'>
                        <FaInstagram size={32} />
                        <h2>Instagram</h2>
                    </div>
                    <div className='home_follow_us'>
                        <FaYoutube size={32} />
                        <h2>Youtube</h2>
                    </div>
                    <div className='home_follow_us'>
                        <FaFacebookF size={32} />
                        <h2>Facebook</h2>
                    </div>
                </div>
            </div>
        </div>
    )
}
