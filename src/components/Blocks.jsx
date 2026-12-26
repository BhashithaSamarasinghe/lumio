// Shows the text of a case study or an answer from the data files.
function Blocks({ blocks }) {
  return blocks.map((block, index) => <Block block={block} key={index} />)
}

function Block({ block }) {
  switch (block.type) {
    case 'heading':
      return <h4>{block.text}</h4>
    case 'points':
      return (
        <ul className={/^\d/.test(block.items[0].term) ? 'numbered' : undefined}>
          {block.items.map(({ term, text }) => (
            <li key={term}>
              <strong>{term}:</strong> {text}
            </li>
          ))}
        </ul>
      )
    case 'steps':
      return (
        <ol>
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
      )
    case 'table':
      return (
        <div className="table-scroll" tabIndex={0} role="group" aria-label="Table">
          <table>
            <thead>
              <tr>
                {block.head.map((cell) => (
                  <th scope="col" key={cell}>
                    {cell}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row) => (
                <tr key={row.join()}>
                  {row.map((cell, index) => (
                    <td key={index}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )
    default:
      return <p>{block.text}</p>
  }
}

export default Blocks
