import styled from 'styled-components'
import Header from './components/Header'
import TaskInput from './components/TaskInput'

function App() {

  return (
    <>
     <Header title="Task Manager App" />
     <ContentWrapper> 
     <TaskInput />
     </ContentWrapper>
    </>
  )
}

export default App
const ContentWrapper = styled.div`
padding-top: 80px;
`