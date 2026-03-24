import React from 'react'
import Info from './Info'
import Inpput from './Inpput'
import Buttonbtn from './Buttonbtn'

const Global = () => {
  return (
    <div>
 <Info><h1>Обратный звонок</h1> <p>Отправьте нам свои контакты и наш менеджер <br />
 Свяжеться с вами ближайшее время</p></Info>
 <Inpput Inpput="Ваш имя"/>
 <br />
 <Inpput Inpput="ваш номер"/>
 <br />
 <Buttonbtn>Перезвоните мне</Buttonbtn>
 <br />
 <Buttonbtn>Назначить время звонка</Buttonbtn>
    </div>
  )
}

export default Global