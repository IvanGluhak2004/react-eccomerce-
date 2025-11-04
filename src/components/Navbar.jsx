import React from 'react'
import styled from 'styled-components'
import { Search, ShoppingCartOutlined } from '@mui/icons-material'
import { Badge } from '@mui/material';


const Container = styled.div`
height: 60px;
background-color: white;
border-bottom: 1px solid #f0f0f0;
`;

const Wrapper = styled.div`
padding: 10px 20px;
display: flex;
align-items: center;
justify-content: space-between;
height: 100%;
`;

const Language = styled.span`
font-size: 14px;
cursor: pointer;
color: #333;
text-transform: uppercase;
`;

const Left = styled.div`
flex: 1;
display: flex;
align-items: center;
gap: 20px;
`;

const SearchContainer = styled.div`
border: 1px solid #e0e0e0;
display: flex;
align-items: center;
padding: 8px 12px;
border-radius: 4px;
background-color: #f9f9f9;
`;

const Input = styled.input`
border: none;
background: transparent;
outline: none;
margin-right: 8px;
font-size: 14px;
width: 200px;
`;

const Center = styled.div`
flex: 1;
display: flex;
justify-content: center;
text-align: center;
`;

const MenuItem = styled.div`
font-size: 14px;
cursor: pointer;
margin-left: 25px;
`;

const Right = styled.div`
flex: 1;
display: flex;
justify-content: flex-end;
`;

const Logo = styled.h1`
font-weight: bold;
font-size: 24px;
margin: 0;
color: #333;
letter-spacing: 1px;
`;

const RightText = styled.span`
font-size: 14px;
color: #333;
cursor: pointer;
`;


const Navbar = () => {
  return (
    <Container>
        <Wrapper>
            <Left>
                <Language>EN</Language>
                <SearchContainer>
                    <Input placeholder="Search"/>
                    <Search style={{ fontSize: '18px', color: '#666' }}/>
                </SearchContainer>
            </Left>

            <Center>
                <Logo>MoodMedia</Logo>
            </Center>
            
            <Right>
                <MenuItem>
                REGISTER
                </MenuItem>
                <MenuItem>
                SIGN IN
                </MenuItem>
                <MenuItem>
                <Badge badgeContent={0} color="primary">
                    <ShoppingCartOutlined/>
                    </Badge>
                </MenuItem>
            </Right>
        </Wrapper>
    </Container>
  )
}

export default Navbar
