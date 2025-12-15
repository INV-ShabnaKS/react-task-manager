import styled from 'styled-components'
type HeaderProps = {
  title: string
}
const Header = ({title}:HeaderProps) => {
  return (
    <>
    <HeaderWrapper>
      <StyledHeader>{title}</StyledHeader>
    </HeaderWrapper>
    </>
  )
}

export default Header
const StyledHeader = styled.h1`
  font-size: 36px;
  text-align: center;
  color: #ffffff;
  margin-bottom: 20px;
  background-color: #535453;
`
const HeaderWrapper = styled.div`
  width: 100%;
  height: 80px;
  background-color: #535453;
  display: flex;
  align-items: center;
  justify-content: left;
  box-shadow: 0 2px 4px rgba(0,0,0,0.2);
  position: fixed;
  top: 0;
  left: 0;
`


