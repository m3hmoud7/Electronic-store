import { Container, Stack } from '@mui/material';
import BannerCarousel from './BannerCarousel';

export default function AdsBanner() {
  return (
    <Stack  my="35px">
        <Container>
          <BannerCarousel/>
        </Container>
    </Stack>
  )
}
