
import React from 'react';
import styled from 'styled-components';

const ItemContainer = styled.div`
  flex: 1;
  margin: 10px;
  height: 250px;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f5f5f5;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
`;

const Image = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0.8;
`;

const Title = styled.h2`
  position: absolute;
  bottom: 20px;
  left: 20px;
  color: #222;
  background: rgba(255,255,255,0.7);
  padding: 8px 16px;
  border-radius: 5px;
  font-size: 20px;
  font-weight: 600;
`;

const CategoryItem = ({ item }) => {
  return (
    <ItemContainer>
      <Image src={item.img} alt={item.title} />
      <Title>{item.title}</Title>
    </ItemContainer>
  );
};

export default CategoryItem;
