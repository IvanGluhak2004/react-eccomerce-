import React, { useState } from 'react';
import styled from 'styled-components';
import { ArrowLeftOutlined, ArrowRightOutlined } from '@mui/icons-material';
import { categories } from '../data';

const SliderContainer = styled.div`
width: 100%;
height: 100vh;
display: flex;
position: relative;
overflow: hidden;
transition: background 1.5s ease;
`;

const Wrapper = styled.div`
height: 100%;
display: flex;
transition: all 1.5s ease;
transform: translateX(${props => props.slideIndex * -100}vw);
`;

const Slide = styled.div`
width: 100vw;
height: 100vh;
display: flex;
align-items: center;
`;

const ImgContainer = styled.div`
height: 100%;
flex: 1;
display: flex;
align-items: center;
justify-content: center;
`;

const Image = styled.img`
height: 80%;
object-fit: cover;
`;

const InfoContainer = styled.div`
flex: 1;
padding: 50px;
display: flex;
flex-direction: column;
justify-content: center;
`;

const Title = styled.h1`
font-size: 70px;
font-weight: bold;
margin: 0;
color: #333;
`;

const Desc = styled.p`
margin: 50px 0px;
font-size: 20px;
font-weight: 500;
letter-spacing: 3px;
color: #666;
`;

const Button = styled.button`
padding: 15px 30px;
font-size: 20px;
background-color: transparent;
border: 2px solid #333;
cursor: pointer;
width: fit-content;
transition: all 0.3s ease;
&:hover {
  background-color: #333;
  color: white;
}
`;

const Arrow = styled.div`
width: 50px;
height: 50px;
background-color: #fff;
border-radius: 50%;
display: flex;
align-items: center;
justify-content: center;
position: absolute;
top: 0;
bottom: 0;
left: ${props => props.direction === "left" && "10px"};
right: ${props => props.direction === "right" && "10px"};
margin: auto;
cursor: pointer;
opacity: 0.5;
z-index: 2;
transition: opacity 0.3s ease;
&:hover {
  opacity: 1;
}
`;

const Slider = () => {
  const [slideIndex, setSlideIndex] = useState(0);
  
  // Slider koristi podatke iz data.js
  const sliderData = categories;

  const handleClick = (direction) => {
    if (direction === "left") {
      setSlideIndex(slideIndex > 0 ? slideIndex - 1 : sliderData.length - 1);
    } else {
      setSlideIndex(slideIndex < sliderData.length - 1 ? slideIndex + 1 : 0);
    }
  };

  return (
    <SliderContainer>
      <Arrow direction="left" onClick={() => handleClick("left")}> 
        <ArrowLeftOutlined/>
      </Arrow>
      <Wrapper slideIndex={slideIndex}>
        {sliderData.map((item) => (
          <Slide key={item.id}>
            <ImgContainer>
              <Image src={item.img} />
            </ImgContainer>
            <InfoContainer>
              <Title>{item.title}</Title>
              <Desc>SHOP NOW FOR THE BEST DEALS!</Desc>
              <Button>SHOP NOW</Button>
            </InfoContainer>
          </Slide>
        ))}
      </Wrapper>
      <Arrow direction="right" onClick={() => handleClick("right")}> 
        <ArrowRightOutlined/>
      </Arrow>
    </SliderContainer>
  )
}

export default Slider
