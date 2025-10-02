
import Deals from '../components/Deals/Deals'
import LaptopSection from '../components/LaptopSection/LaptopSection'
import MainSection from '../components/MainSection/MainSection'
import ProductVariety from '../components/productsVariety/ProductVariety'
import TopRated from '../components/TopRated/TopRated'

export default function Home() {
  return (
    <>
        <MainSection/>
        <ProductVariety/>
        <LaptopSection/>
        <Deals/>
        {/* <TopRated/> */}
    </>
  )
}
