  class MyCrudLocal {

    constructor(key = "myCrudData") {
      this.key = key;
      this.data = JSON.parse(localStorage.getItem(this.key)) || [];
      this.currentId = this.data.length ? Math.max(...this.data.map(i => i.id)) + 1 : 0;
    }

  save() {
     localStorage.setItem(this.key, JSON.stringify(this.data));
  }
  
  getAll() {
    return [...this.data];
  }

  create(item) {
     
    const newItem = { ...item, id: this.currentId ++ };

    this.data.push(newItem);
    this.save();

    return this;
  }

  update(id, newData) {
    
    const index = this.data.findIndex((i) => i.id === id);

     if(index === -1) {
        return null;
     }

     this.data[index] = { ...this.data[index], ...newData};
     this.save();
     return this;

  }
  
  getByName(name) {
    const index = this.data.findIndex((i) => i.name === name);
    const objectName = this.data.find((item) => item.name === name)
      if(index === -1) {
        return null;
      }

    return objectName;
  }

  getById(id) {

   const index = this.data.findIndex((i) => i.id === id);
   const objectId = this.data.find((i) => i.id === id);
      if(index === -1) {
        return null;
      }

    return objectId;
  }

   delete(id) {

    const index = this.data.findIndex((i) => i.id === id);
       
      if(index === -1) {
        return false;
     }

     this.data.splice(index, 1);
     this.save();

     return this;
   }

   clearData() {
    this.data = [];
    localStorage.removeItem(this.key);
    this.currentId = 0;
   }
}

window.MyCrudLocal = MyCrudLocal;