import React from 'react'
import Header from "./components/Header"
import Footer from "./components/Footer"
import Items from "./components/Items"
import Categories from './components/Categories'
import ShowFullItem from './components/ShowFullItem'

class App extends React.Component{
  constructor(props){
    super(props)
    this.state = {
      orders: [],
      currentItems: [],
      items: [
        {
          "id": 1,
          "title": "Современный ночник",
          "img": "nightstands.jpg",
          "desc": "Высококачественная деревянная конструкция с элегантным дизайном.",
          "price": 66.1,
          "category": "lights"
        },
        {
          "id": 2,
          "title": "Кожаный стул",
          "img": "chairs-leather.jpeg",
          "desc": "Высококачественная обивка с мягкими подушками.",
          "price": 107.2,
          "category": "chairs"
        },
        {
          "id": 3,
          "title": "Обеденный стол",
          "img": "dining-tables-fabric.jpg",
          "desc": "Эргономичная форма для максимального комфорта.",
          "price": 131.87,
          "category": "tables"
        },
        {
          "id": 4,
          "title": "Кровать",
          "img": "beds-leather.jpeg",
          "desc": "Просторное хранилище с элегантной отделкой.",
          "price": 50.13,
          "category": "sofa"
        },
        {
          "id": 5,
          "title": "Журнальный столик",
          "img": "coffee-tables-fabric.jpg",
          "desc": "Высококачественная деревянная конструкция с элегантным дизайном.",
          "price": 55.97,
          "category": "tables"
        },
        {
          "id": 6,
          "title": "Деревянные стулья",
          "img": "chairs-wooden.jpeg",
          "desc": "Идеально подходит для гостиной или офиса.",
          "price": 108.12,
          "category": "chairs"
        },
        {
          "id": 7,
          "title": "Деревянный обеденный стол",
          "img": "dining-tables-wooden.jpg",
          "desc": "Прочный и простой в сборке.",
          "price": 141.77,
          "category": "tables"
        },
        {
          "id": 8,
          "title": "Деревянные Шкафы",
          "img": "cabinets-wooden.jpg",
          "desc": "Идеально подходит для гостиной или офиса.",
          "price": 85.1,
          "category": "tables"
        },
        {
          "id": 9,
          "title": "Серые Полки",
          "img": "shelves-grey.jpg",
          "desc": "Идеально подходит для гостиной или офиса.",
          "price": 130.0,
          "category": "tables"
        },
        {
          "id": 10,
          "title": "Кожаный диван",
          "img": "sofas-leather.jpeg",
          "desc": "Просторное хранилище с элегантной отделкой.",
          "price": 51.51,
          "category": "sofa"
        }
      ],
      ShowFullItem: false, 
      fullItem: {}
    }
    this.state.currentItems = this.state.items
    this.addToOrder = this.addToOrder.bind(this)
    this.deleteOrder = this.deleteOrder.bind(this)
    this.chooseCategory = this.chooseCategory.bind(this)
    this.onShowItem = this.onShowItem.bind(this)
  }
  render() {
    return (
      <div className="wrapper">
        <Header orders={this.state.orders} onDelete={this.deleteOrder} />
        <Categories chooseCategory={this.chooseCategory} />
        <Items onShowItem={this.onShowItem} items={this.state.currentItems} onAdd={this.addToOrder}/>

        {this.state.ShowFullItem && <ShowFullItem onAdd={this.addToOrder} onShowItem={this.onShowItem} item={this.state.fullItem}/>}
        <Footer />
      </div>
    )
  }

  onShowItem(item){
    this.setState({fullItem: item})
    this.setState({ShowFullItem: !this.state.ShowFullItem})
  }

  chooseCategory(category){
    if(category === 'all'){
      this.setState({currentItems: this.state.items})
      return
    }
    this.setState({
      currentItems: this.state.items.filter(el => el.category === category)
    })
  }
  
  deleteOrder(id){
    this.setState({orders: this.state.orders.filter(el => el.id !== id)})
  }

  addToOrder(item){
    let isInArray = false
    this.state.orders.forEach(el => {
      if(el.id === item.id)
        isInArray = true
    })
    if(!isInArray)
      this.setState({orders: [...this.state.orders, item]})
  }
}

export default App;
