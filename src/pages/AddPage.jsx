import React from 'react';
import { useNavigate } from 'react-router-dom';
import Navigation from '../components/Navigation';
import { addNote } from '../utils/local-data';

// Wrapper to inject navigate into class component
function AddPage() {
  const navigate = useNavigate();
  return <AddPageClass navigate={navigate} />;
}

class AddPageClass extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      title: '',
      body: '',
    };

    this.onTitleChangeHandler = this.onTitleChangeHandler.bind(this);
    this.onBodyInputHandler = this.onBodyInputHandler.bind(this);
    this.onSubmitHandler = this.onSubmitHandler.bind(this);
  }

  onTitleChangeHandler(event) {
    this.setState({ title: event.target.value });
  }

  onBodyInputHandler(event) {
    this.setState({ body: event.target.innerHTML });
  }

  onSubmitHandler() {
    const { title, body } = this.state;
    if (!title.trim()) return;
    addNote({ title, body });
    this.props.navigate('/');
  }

  render() {
    const { title } = this.state;

    return (
      <>
        <Navigation />
        <main>
          <div className="add-new-page__input">
            <input
              className="add-new-page__input__title"
              type="text"
              placeholder="Judul catatan..."
              value={title}
              onChange={this.onTitleChangeHandler}
            />
            <div
              className="add-new-page__input__body"
              data-placeholder="Tulis catatan di sini..."
              contentEditable
              onInput={this.onBodyInputHandler}
              suppressContentEditableWarning
            />
          </div>
        </main>
        <div className="add-new-page__action">
          <button
            className="action"
            title="Simpan catatan"
            onClick={this.onSubmitHandler}
          >
            💾
          </button>
        </div>
      </>
    );
  }
}

export default AddPage;
