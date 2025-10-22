import Article from "../models/article.js";

///////   get  ////////
export const getAllArticles = async (req, res) => {
    try {
        const allArticles = await Article.find();
        if (allArticles.length === 0) {
            return res.status(400).json({message: "article doesn't find"});
        }
        return res.status(200).json(allArticles);
    } catch (error) {
        
    }
}




/////////    post  /////
export const createArticle = async (req, res)=> {
    const {article, userId} = req.body;
    console.log(req.body)
    try {
        if (!article) {
           return res.status(400).json({message: "article is empty"})
        }
        const newArticle = new Article({article, userId});
        await newArticle.save()
        return res.status(201).json({message: "article create successfully"})
    } catch (error) {
        return res.status(500).json({message: "article creating error"})
    }
}


//////////   article delete   ///////

export const deleteArticle = async (req, res) => {
    try {
        const { id } = req.params;

        const article = await Article.findOneAndDelete({ id });
        if (!article) {
            return res.status(404).json({ message: "article not found" })
        }

        return res.status(200).json({ message: "article deleted successfully", article })
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "error deleting article" })
    }
}