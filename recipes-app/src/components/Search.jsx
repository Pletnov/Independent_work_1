import { useState } from 'react'

function Search({ initialValue, onSearch }) {
    const [text, setText] = useState(initialValue)
    function handleSubmit(event) {
        event.preventDefault()
        onSearch(text.trim())
    }
    function handleClear() {
        setText('')
        onSearch('')
    }
    return (
        <form onSubmit={handleSubmit} className="field has-addons mb-5">
            <div className="control is-expanded">
                <input
                    className="input"
                    type="search"
                    placeholder="Пошук за імʼям або кухнею"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                />
            </div>
            <div className="control">
                <button type="submit" className="button is-primary">
                    Знайти
                </button>
            </div>
            {initialValue && (
                <div className="control">
                    <button type="button" className="button" onClick={handleClear}>
                        Очистити
                    </button>
                </div>
            )}
        </form>
    )
}

export default Search